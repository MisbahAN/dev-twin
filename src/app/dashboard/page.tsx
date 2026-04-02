"use client";

import { useState, useRef } from "react";
import { MessageCircle, Users, History } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useTeamMembers } from "@/features/dashboard/use-team-members";
import { AskAgent } from "@/features/agent/ask-agent";
import { TeamMemberList } from "@/features/dashboard/team-member-list";
import { InteractionLog } from "@/features/dashboard/interaction-log";
import { EscalationPanel } from "@/features/escalation/escalation-panel";
import { ProfileViewer } from "@/features/ingestion/profile-viewer";
import { SectionHeader } from "@/components/ui/section-header";
import { ComingSoon } from "./coming-soon";
import { DashboardFooter } from "./dashboard-footer";
import { WelcomeHero } from "./welcome-hero";

export default function DashboardPage(): React.JSX.Element {
  const { firebaseUser, role, displayName } = useAuth();
  const uid = firebaseUser?.uid ?? "";
  const { members, loading, error } = useTeamMembers(uid);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState("");
  const [askTargetUid, setAskTargetUid] = useState<string | undefined>();
  const askRef = useRef<HTMLDivElement>(null);
  const usersMap: Record<string, string> = {
    ...(uid && displayName ? { [uid]: displayName } : {}),
    ...Object.fromEntries(members.map((m) => [m.uid, m.displayName])),
  };

  function handleAskMember(uid: string): void {
    setAskTargetUid(uid);
    askRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="space-y-10">
      {displayName && <WelcomeHero displayName={displayName} />}
      {!loading && !error && members.length > 0 && (
        <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <SectionHeader icon={Users} title="Team" />
          <TeamMemberList members={members} onAsk={handleAskMember}
            onSelect={(u, n) => { setSelectedUid(u); setSelectedName(n); }} />
        </div>
      )}
      <div ref={askRef} className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
        <SectionHeader icon={MessageCircle} title="Ask an agent"
          description={role === "intern" ? "Ask a senior developer's agent a question." : "Ask a team member's agent for updates."} />
        {loading && <p className="text-sm text-gray-400">Loading team…</p>}
        {error && <p className="text-sm text-red-500">{error}</p>}
        {!loading && !error && members.length > 0 && (
          <AskAgent members={members} currentUid={uid} externalTargetUid={askTargetUid} />
        )}
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        <EscalationPanel currentUid={uid} />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
        <SectionHeader icon={History} title="Interaction history" />
        <InteractionLog currentUid={uid} usersMap={usersMap} />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
        <ComingSoon />
      </div>
      <DashboardFooter />
      {selectedUid && (
        <ProfileViewer uid={selectedUid} displayName={selectedName}
          onClose={() => setSelectedUid(null)} />
      )}
    </div>
  );
}
