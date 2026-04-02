import { Rocket, RefreshCw, Users } from "lucide-react";
import { SiSlack, SiGit, SiGmail, SiClaude } from "react-icons/si";
import { SectionHeader } from "@/components/ui/section-header";
import { ComingSoonCard } from "./coming-soon-card";

const ITEMS = [
  { icon: SiSlack, title: "Slack Bot Integration", description: "Real-time escalation notifications via Slack. Creates a channel with relevant parties when human review is needed." },
  { icon: SiGit, title: "ADO MCP Connector", description: "Automatic ingestion from Azure DevOps pull requests, code reviews, and work item discussions." },
  { icon: SiGmail, title: "Email & Calendar Sync", description: "Ingest context from email threads and calendar meeting notes to keep developer profiles current." },
  { icon: RefreshCw, title: "Auto-Sync on Events", description: "Profiles update automatically on every push, PR, Slack message, or email. Always up to date." },
  { icon: SiClaude, title: "IDE MCP Server", description: "Query any developer's agent directly from Claude Code, Cursor, or VS Code. No context switching." },
  { icon: Users, title: "Agent-to-Agent Conversations", description: "Your AI agent autonomously consults other agents before escalating to humans. Multi-hop knowledge retrieval." },
];

export function ComingSoon(): React.JSX.Element {
  return (
    <div>
      <SectionHeader icon={Rocket} title="Coming Soon" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item) => (
          <ComingSoonCard
            key={item.title}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}
