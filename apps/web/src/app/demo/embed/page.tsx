

"use client";

import { useState } from "react";

import UploadPanel from "@/components/demo/UploadPanel";
import BlockchainPanel from "@/components/demo/BlockchainPanel";
import PaymentsPanel from "@/components/demo/PaymentsPanel";
import VisualizationPanel from "@/components/demo/VisualizationPanel";
import Tabs from "@/components/demo/Tabs";
import "@/components/demo/DemoSMPT.css";
import { Radio, Music, Zap } from "lucide-react";

export default function DemoEmbedPage() {
  const [activeTab, setActiveTab] = useState<"upload" | "blockchain" | "payments">("upload");

  return (
    <div className="demo-container">
      {/* Live Banner */}
      <div className="live-banner">
        <div className="live-banner-content">
          <Radio style={{ marginRight: 12 }} />
          <div>
            <strong>Execution reference generated in a test environment</strong>
            <div className="live-banner-sub">This is a demonstration artifact for educational and evaluation use.</div>
          </div>
        </div>
        <div className="live-banner-tag">SMPT Demonstration</div>
      </div>

      {/* Header */}
      <header className="demo-header">
        <div className="logo">
          <Music style={{ marginRight: 8 }} />
          <span>Svensk Music Protocol Technology</span>
        </div>

        <div className="purpose-box">
          <strong>Purpose of this document</strong><br />
          <span>This agreement is a demonstration artifact used to illustrate how royalty splits can be clearly documented and reviewed.</span>
        </div>

        <p className="subtitle">Demonstration of transparent royalty split documentation</p>

        <div className="demo-status">
          <Zap style={{ marginRight: 6 }} />
          <span>Execution reference generated in a test environment</span>
        </div>
      </header>

      {/* Tabs */}
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Layout */}
      <div className="main-layout">
        {activeTab === "upload" && <UploadPanel />}
        {activeTab === "blockchain" && <BlockchainPanel />}
        {activeTab === "payments" && <PaymentsPanel />}
      </div>

      {/* Visualization Panel */}
      <VisualizationPanel activeTab={activeTab} />
    </div>
  );
}
