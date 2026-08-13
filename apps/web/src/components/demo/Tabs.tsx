
"use client";
import "./DemoSMPT.css";

interface TabsProps {
  activeTab: "upload" | "blockchain" | "payments";
  setActiveTab: (tab: "upload" | "blockchain" | "payments") => void;
}

export default function Tabs({ activeTab, setActiveTab }: TabsProps) {
  return (
    <div className="tabs">
      <button className={activeTab === "upload" ? "active" : undefined} onClick={() => setActiveTab("upload")}>Upload & Split</button>
      <button className={activeTab === "blockchain" ? "active" : undefined} onClick={() => setActiveTab("blockchain")}>Blockchain Verification</button>
      <button className={activeTab === "payments" ? "active" : undefined} onClick={() => setActiveTab("payments")}>Payment Flow</button>
    </div>
  );
}
