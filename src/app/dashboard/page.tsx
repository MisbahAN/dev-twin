"use client";

import { useState } from "react";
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

export default function DashboardPage(): React.JSX.Element {
  const { firebaseUser, role, displayName } = useAuth();
  const uid = firebaseUser?.uid ?? "";
  const { members, loading, error } = useTeamMembers(uid);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState("");

  const usersMap: Record<string, string> = {
    ...(uid && displayName ? { [uid]: displayName } : {}),
    ...Object.fromEntries(members.map((m) => [m.uid, m.displayName])),
  };

  function handleSelectMember(memberUid: string, memberName: string): void {
    setSelectedUid(memberUid);
    setSelectedName(memberName);
  }

  return (
    <div className="space-y-12">
      {displayName && (
        <p className="font-serif text-2xl text-gray-700">
          Welcome back,{" "}
          <span className="font-semibold text-gray-900">{displayName}</span>
        </p>
      )}
      <div>
        <SectionHeader icon={MessageCircle} title="Ask an agent"
          description={role === "intern" ? "Ask a senior developer's agent a question." : "Ask a team member's agent for updates."}
        />
        {loading && <p className="text-sm text-gray-400">Loading team…</p>}
        {error && <p className="text-sm text-red-500">{error}</p>}
        {!loading && !error && members.length > 0 && (
          <AskAgent members={members} currentUid={uid} />
        )}
      </div>
      {!loading && !error && members.length > 0 && (
        <div>
          <SectionHeader icon={Users} title="Team" />
          <TeamMemberList members={members} onSelect={handleSelectMember} />
        </div>
      )}
      <EscalationPanel currentUid={uid} />
      <div>
        <SectionHeader icon={History} title="Interaction history" />
        <InteractionLog currentUid={uid} usersMap={usersMap} />
      </div>
      <ComingSoon />
      {selectedUid && (
        <ProfileViewer
          uid={selectedUid}
          displayName={selectedName}
          onClose={() => setSelectedUid(null)}
        />
      )}
    </div>
  );
}
