import React from "react";
import SectionBox from "./SectionBox";

export default function OutputCard({ summary }) {
  return (
    <div className="output-wrapper glass-card">
      <h2 className="output-header">Summary of Your Transcript</h2>

      <div className="output-grid">

        <SectionBox title="TL;DR" data={summary.tldr} color="lavender" />

        <SectionBox title="Executive Summary" data={summary.executive_summary} color="lavender" />

        <SectionBox title="Progress / Updates" data={summary.progress_updates} color="blue" />

        <SectionBox title="Difficulties / Challenges" data={summary.challenges} color="blue" />

        <SectionBox title="Risks / Blockers" data={summary.risks_blockers} color="red" />

        <SectionBox title="Decisions Made" data={summary.decisions} color="blue" />

        <SectionBox title="Next Steps" data={summary.next_steps} color="blue" />

        <SectionBox title="Project Health" data={summary.project_health} color="yellow" />

        <SectionBox
          title="Team Alignment — Agreements"
          data={summary.team_alignment?.agreements}
          color="green"
        />

        <SectionBox
          title="Team Alignment — Misalignments"
          data={summary.team_alignment?.misalignments}
          color="green"
        />

        <SectionBox
          title="Team Alignment — Confusions"
          data={summary.team_alignment?.confusions}
          color="green"
        />

      </div>
    </div>
  );
}
