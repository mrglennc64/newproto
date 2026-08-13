// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title BeatTemplate
 * @dev NFT-based beat template system where producers upload beats and artists submit vocals
 */
contract BeatTemplate is ERC721, Ownable, ReentrancyGuard {
    struct Beat {
        uint256 id;
        address producer;
        string audioIPFS;
        string title;
        uint256 price;
        uint256 submissionDeadline;
        uint256 votingDeadline;
        uint256 maxSubmissions;
        uint256 submissionCount;
        bool isActive;
    }
    
    struct VocalSubmission {
        uint256 id;
        uint256 beatId;
        address artist;
        string vocalIPFS;
        string artistName;
        uint256 votes;
        bool isWinner;
        uint256 submittedAt;
    }
    
    mapping(uint256 => Beat) public beats;
    mapping(uint256 => VocalSubmission) public submissions;
    mapping(uint256 => uint256[]) public beatSubmissions;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    
    uint256 public totalBeats;
    uint256 public totalSubmissions;
    
    uint256 public constant PRODUCER_FEE_PERCENT = 7000; // 70%
    uint256 public constant LABEL_FEE_PERCENT = 3000;    // 30%
    
    event BeatCreated(uint256 indexed beatId, address indexed producer, string title);
    event VocalSubmitted(uint256 indexed submissionId, uint256 indexed beatId, address indexed artist);
    event VoteCast(uint256 indexed submissionId, address indexed voter);
    event WinnerAnnounced(uint256 indexed beatId, uint256 indexed submissionId, address indexed artist);
    
    constructor() ERC721("BlessTheBeat Submissions", "BTBS") {}
    
    /**
     * @dev Producer creates a beat template
     */
    function createBeat(
        string memory audioIPFS,
        string memory title,
        uint256 price,
        uint256 submissionDuration,
        uint256 votingDuration,
        uint256 maxSubmissions
    ) external returns (uint256) {
        uint256 beatId = ++totalBeats;
        
        beats[beatId] = Beat({
            id: beatId,
            producer: msg.sender,
            audioIPFS: audioIPFS,
            title: title,
            price: price,
            submissionDeadline: block.timestamp + submissionDuration,
            votingDeadline: block.timestamp + submissionDuration + votingDuration,
            maxSubmissions: maxSubmissions,
            submissionCount: 0,
            isActive: true
        });
        
        emit BeatCreated(beatId, msg.sender, title);
        return beatId;
    }
    
    /**
     * @dev Artist submits vocals over a beat
     */
    function submitVocal(
        uint256 beatId,
        string memory vocalIPFS,
        string memory artistName
    ) external payable nonReentrant returns (uint256) {
        Beat storage beat = beats[beatId];
        
        require(beat.isActive, "Beat not active");
        require(block.timestamp <= beat.submissionDeadline, "Submission period ended");
        require(beat.submissionCount < beat.maxSubmissions, "Max submissions reached");
        require(msg.value == beat.price, "Incorrect submission fee");
        
        uint256 submissionId = ++totalSubmissions;
        
        submissions[submissionId] = VocalSubmission({
            id: submissionId,
            beatId: beatId,
            artist: msg.sender,
            vocalIPFS: vocalIPFS,
            artistName: artistName,
            votes: 0,
            isWinner: false,
            submittedAt: block.timestamp
        });
        
        beatSubmissions[beatId].push(submissionId);
        beat.submissionCount++;
        
        // Mint NFT to artist as proof of submission
        _safeMint(msg.sender, submissionId);
        
        // Distribute submission fee
        _distributeFee(beat.producer, msg.value);
        
        emit VocalSubmitted(submissionId, beatId, msg.sender);
        return submissionId;
    }
    
    /**
     * @dev Fans vote on submissions
     */
    function vote(uint256 submissionId) external {
        VocalSubmission storage submission = submissions[submissionId];
        Beat storage beat = beats[submission.beatId];
        
        require(submission.id != 0, "Submission does not exist");
        require(block.timestamp > beat.submissionDeadline, "Voting not started");
        require(block.timestamp <= beat.votingDeadline, "Voting ended");
        require(!hasVoted[submissionId][msg.sender], "Already voted");
        
        submission.votes++;
        hasVoted[submissionId][msg.sender] = true;
        
        emit VoteCast(submissionId, msg.sender);
    }
    
    /**
     * @dev Announce winner after voting ends
     */
    function announceWinner(uint256 beatId) external {
        Beat storage beat = beats[beatId];
        
        require(beat.isActive, "Beat not active");
        require(block.timestamp > beat.votingDeadline, "Voting still ongoing");
        
        uint256[] memory submissionIds = beatSubmissions[beatId];
        require(submissionIds.length > 0, "No submissions");
        
        // Find submission with most votes
        uint256 winningSubmissionId = submissionIds[0];
        uint256 maxVotes = submissions[submissionIds[0]].votes;
        
        for (uint256 i = 1; i < submissionIds.length; i++) {
            if (submissions[submissionIds[i]].votes > maxVotes) {
                maxVotes = submissions[submissionIds[i]].votes;
                winningSubmissionId = submissionIds[i];
            }
        }
        
        submissions[winningSubmissionId].isWinner = true;
        beat.isActive = false;
        
        emit WinnerAnnounced(beatId, winningSubmissionId, submissions[winningSubmissionId].artist);
    }
    
    /**
     * @dev Get all submissions for a beat
     */
    function getBeatSubmissions(uint256 beatId) external view returns (uint256[] memory) {
        return beatSubmissions[beatId];
    }
    
    /**
     * @dev Internal function to distribute submission fees
     */
    function _distributeFee(address producer, uint256 amount) private {
        uint256 producerShare = (amount * PRODUCER_FEE_PERCENT) / 10000;
        uint256 labelShare = amount - producerShare;
        
        (bool success1, ) = producer.call{value: producerShare}("");
        (bool success2, ) = owner().call{value: labelShare}("");
        
        require(success1 && success2, "Fee distribution failed");
    }
}
