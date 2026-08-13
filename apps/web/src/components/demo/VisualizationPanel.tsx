
"use client";
import "./DemoSMPT.css";

export default function VisualizationPanel({ activeTab }: { activeTab: string }) {
  return (
    <div className="visualization-panel">
      {/* Visualization logic here, e.g. pie chart, summary, etc. */}
      <h3>Visualization ({activeTab})</h3>
    </div>
  );
}
