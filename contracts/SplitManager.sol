// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title SplitManager
 * @dev Manages music split sheets on-chain with multi-sig approval
 */
contract SplitManager is Ownable, ReentrancyGuard {
    struct Split {
        uint256 id;
        string songTitle;
        string isrc;
        address[] contributors;
        uint256[] percentages; // In basis points (1% = 100)
        mapping(address => bool) approved;
        uint256 approvalCount;
        bool finalized;
        uint256 createdAt;
    }
    
    Split[] public splits;
    mapping(string => uint256) public isrcToSplitId;
    mapping(address => uint256[]) public contributorSplits;
    
    event SplitCreated(
        uint256 indexed splitId,
        string songTitle,
        string isrc,
        address[] contributors,
        uint256[] percentages
    );
    
    event SplitApproved(uint256 indexed splitId, address indexed contributor);
    event SplitFinalized(uint256 indexed splitId);
    event RoyaltyDistributed(uint256 indexed splitId, uint256 amount);
    
    /**
     * @dev Create a new split sheet
     * @param songTitle The title of the song
     * @param isrc The ISRC code
     * @param contributors Array of contributor addresses
     * @param percentages Array of percentages in basis points
     */
    function createSplitSheet(
        string memory songTitle,
        string memory isrc,
        address[] memory contributors,
        uint256[] memory percentages
    ) external returns (uint256) {
        require(contributors.length > 0, "No contributors");
        require(contributors.length == percentages.length, "Length mismatch");
        require(isrcToSplitId[isrc] == 0, "ISRC already exists");
        
        // Validate percentages sum to 10000 (100%)
        uint256 totalPercentage = 0;
        for (uint256 i = 0; i < percentages.length; i++) {
            totalPercentage += percentages[i];
            require(contributors[i] != address(0), "Invalid contributor");
        }
        require(totalPercentage == 10000, "Percentages must sum to 100%");
        
        uint256 splitId = splits.length;
        Split storage newSplit = splits.push();
        
        newSplit.id = splitId;
        newSplit.songTitle = songTitle;
        newSplit.isrc = isrc;
        newSplit.contributors = contributors;
        newSplit.percentages = percentages;
        newSplit.approvalCount = 0;
        newSplit.finalized = false;
        newSplit.createdAt = block.timestamp;
        
        isrcToSplitId[isrc] = splitId + 1; // +1 to distinguish from default 0
        
        for (uint256 i = 0; i < contributors.length; i++) {
            contributorSplits[contributors[i]].push(splitId);
        }
        
        emit SplitCreated(splitId, songTitle, isrc, contributors, percentages);
        return splitId;
    }
    
    /**
     * @dev Approve a split sheet (multi-sig)
     * @param splitId The ID of the split to approve
     */
    function approveSplit(uint256 splitId) external {
        require(splitId < splits.length, "Split does not exist");
        Split storage split = splits[splitId];
        
        require(!split.finalized, "Already finalized");
        require(!split.approved[msg.sender], "Already approved");
        
        // Check if msg.sender is a contributor
        bool isContributor = false;
        for (uint256 i = 0; i < split.contributors.length; i++) {
            if (split.contributors[i] == msg.sender) {
                isContributor = true;
                break;
            }
        }
        require(isContributor, "Not a contributor");
        
        split.approved[msg.sender] = true;
        split.approvalCount++;
        
        emit SplitApproved(splitId, msg.sender);
        
        // Auto-finalize if all contributors approved
        if (split.approvalCount == split.contributors.length) {
            split.finalized = true;
            emit SplitFinalized(splitId);
        }
    }
    
    /**
     * @dev Distribute royalties to contributors
     * @param splitId The ID of the split
     */
    function distributeRoyalties(uint256 splitId) external payable nonReentrant {
        require(splitId < splits.length, "Split does not exist");
        Split storage split = splits[splitId];
        
        require(split.finalized, "Split not finalized");
        require(msg.value > 0, "No funds to distribute");
        
        for (uint256 i = 0; i < split.contributors.length; i++) {
            uint256 amount = (msg.value * split.percentages[i]) / 10000;
            payable(split.contributors[i]).transfer(amount);
        }
        
        emit RoyaltyDistributed(splitId, msg.value);
    }
    
    /**
     * @dev Get split details
     * @param splitId The ID of the split
     */
    function getSplit(uint256 splitId) external view returns (
        string memory songTitle,
        string memory isrc,
        address[] memory contributors,
        uint256[] memory percentages,
        uint256 approvalCount,
        bool finalized
    ) {
        require(splitId < splits.length, "Split does not exist");
        Split storage split = splits[splitId];
        
        return (
            split.songTitle,
            split.isrc,
            split.contributors,
            split.percentages,
            split.approvalCount,
            split.finalized
        );
    }
    
    /**
     * @dev Check if a contributor has approved a split
     */
    function hasApproved(uint256 splitId, address contributor) external view returns (bool) {
        require(splitId < splits.length, "Split does not exist");
        return splits[splitId].approved[contributor];
    }
    
    /**
     * @dev Get all splits for a contributor
     */
    function getContributorSplits(address contributor) external view returns (uint256[] memory) {
        return contributorSplits[contributor];
    }
    
    /**
     * @dev Get total number of splits
     */
    function splitCount() external view returns (uint256) {
        return splits.length;
    }
}
