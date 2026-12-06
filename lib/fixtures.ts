import type { Extraction } from "./schema";

export type Utterance = { t: string; speaker: string; text: string };
export type Fixture = {
  id: string;
  title: string;
  channel: string;
  duration: string;
  transcript: Utterance[];
  extraction: Extraction;
};

// All people and companies below are fictional.
export const fixtures: Fixture[] = [
  {
    id: "q4-roadmap",
    title: "Q4 Product Roadmap Sync",
    channel: "#product-sync",
    duration: "32 min",
    transcript: [
      { t: "00:02", speaker: "Maya Okafor", text: "Okay, let's lock Q4. Three candidates: calendar sync, the Slack dispatch rework, and offline mode. We can realistically ship two." },
      { t: "00:41", speaker: "Daniel Reyes", text: "Offline mode is the scary one. Sync conflicts alone are a quarter of work. I'd push it to Q1." },
      { t: "01:15", speaker: "Priya Natarajan", text: "Agreed. And dispatch is where the churn interviews keep pointing — people don't trust what lands in Slack." },
      { t: "01:52", speaker: "Tom Becker", text: "Data backs that. Teams that edit dispatches before sending retain 31% better." },
      { t: "02:30", speaker: "Maya Okafor", text: "So Q4 is calendar sync and dispatch v2, offline moves to Q1. Objections? … Good, decided." },
      { t: "03:04", speaker: "Daniel Reyes", text: "For calendar sync I need the Google scopes review filed now. It took six weeks last time." },
      { t: "03:20", speaker: "Maya Okafor", text: "Daniel, you own filing that this week." },
      { t: "03:45", speaker: "Priya Natarajan", text: "I'll have the dispatch v2 editing flows in Figma by end of next sprint." },
      { t: "04:10", speaker: "Tom Becker", text: "I'll split the retention dashboard by edited versus unedited dispatches so we can measure v2." },
      { t: "04:32", speaker: "Maya Okafor", text: "Before the sprint starts, please. I'll write the Q4 narrative for exec review this week." },
      { t: "05:02", speaker: "Daniel Reyes", text: "Someone needs to tell support that offline is slipping." },
      { t: "05:15", speaker: "Priya Natarajan", text: "I'll loop them in today." },
    ],
    extraction: {
      summary:
        "Q4 commits to calendar sync and Dispatch v2; offline mode moves to Q1 because sync conflicts would consume the quarter. Dispatch won because teams that edit dispatches retain 31% better.",
      actionItems: [
        { id: "a1", task: "File the Google Calendar scopes review", owner: "Daniel Reyes", role: "Eng Lead", dueTag: "This week" },
        { id: "a2", task: "Write the Q4 narrative for exec review", owner: "Maya Okafor", role: "Head of Product", dueTag: "This week" },
        { id: "a3", task: "Split retention dashboard by edited dispatches", owner: "Tom Becker", role: "Data", dueTag: "This week" },
        { id: "a4", task: "Design Dispatch v2 editing flows in Figma", owner: "Priya Natarajan", role: "Design Lead", dueTag: "Next sprint" },
        { id: "a5", task: "Tell support offline mode moved to Q1", owner: "Priya Natarajan", role: "Design Lead", dueTag: "Today" },
      ],
    },
  },
  {
    id: "security-review",
    title: "Enterprise Security Review",
    channel: "#security-reviews",
    duration: "24 min",
    transcript: [
      { t: "00:03", speaker: "Aisha Rahman", text: "Harbor Federal's questionnaire is back. Three blockers: SAML SSO, EU data residency, and our SOC 2 Type II report under NDA." },
      { t: "00:38", speaker: "Helena Vogt", text: "SOC 2 is easy, the report's done. Jonas, can we send it under our standard NDA?" },
      { t: "00:52", speaker: "Jonas Lindqvist", text: "Yes, once they sign the mutual. I'll send the NDA today." },
      { t: "01:20", speaker: "Marcus Chen", text: "SAML is already in beta with Okta and Entra. I can get Harbor's IdP onto the beta this week." },
      { t: "01:58", speaker: "Helena Vogt", text: "Residency is the real question. Do we commit to Frankfurt?" },
      { t: "02:25", speaker: "Marcus Chen", text: "Frankfurt is provisioned but not load tested. I'd want a sprint." },
      { t: "02:50", speaker: "Helena Vogt", text: "Then we commit to EU residency from contract start next quarter, not day one. Decided. Aisha, tell them today." },
      { t: "03:15", speaker: "Aisha Rahman", text: "They'll also ask about transcript retention." },
      { t: "03:30", speaker: "Helena Vogt", text: "Default 30 days, configurable down to zero. I'll write that into the security addendum this week." },
      { t: "03:58", speaker: "Marcus Chen", text: "And I'll run the Frankfurt load test next sprint." },
    ],
    extraction: {
      summary:
        "Harbor Federal can proceed: the SOC 2 Type II report ships under NDA and SAML SSO joins the beta this week. EU residency in Frankfurt is committed from contract start next quarter, pending a load test.",
      actionItems: [
        { id: "a1", task: "Send the mutual NDA to Harbor Federal", owner: "Jonas Lindqvist", role: "Legal", dueTag: "Today" },
        { id: "a2", task: "Confirm EU residency timeline with Harbor", owner: "Aisha Rahman", role: "Account Exec", dueTag: "Today" },
        { id: "a3", task: "Add Harbor's IdP to the SAML SSO beta", owner: "Marcus Chen", role: "Platform Eng", dueTag: "This week" },
        { id: "a4", task: "Write retention terms into security addendum", owner: "Helena Vogt", role: "Security Lead", dueTag: "This week" },
        { id: "a5", task: "Load test the Frankfurt region", owner: "Marcus Chen", role: "Platform Eng", dueTag: "Next sprint" },
      ],
    },
  },
  {
    id: "design-crit",
    title: "Design Crit: Onboarding Flow",
    channel: "#design-crit",
    duration: "18 min",
    transcript: [
      { t: "00:04", speaker: "Sofia Marquez", text: "This is onboarding v3. We cut seven steps to four; calendar connect is now step two." },
      { t: "00:35", speaker: "Kenji Watanabe", text: "The step count is great. But the empty state after connect is a dead end — nothing says your first meeting lands here." },
      { t: "01:02", speaker: "Lena Fischer", text: "Funnel agrees. 38% drop on that exact screen." },
      { t: "01:30", speaker: "Kenji Watanabe", text: "Show a sample meeting instead. Let people watch a real extraction before their own arrives." },
      { t: "01:55", speaker: "Ravi Iyer", text: "We can reuse the marketing-site replay component. Half a day." },
      { t: "02:20", speaker: "Sofia Marquez", text: "I'll redo the empty state with a sample meeting this week." },
      { t: "02:44", speaker: "Lena Fischer", text: "I want to A/B it against the current flow. I'll set up the experiment once designs land." },
      { t: "03:10", speaker: "Kenji Watanabe", text: "Also, the permission copy is scary. \"Read all calendar events\" — say why." },
      { t: "03:28", speaker: "Sofia Marquez", text: "I'll rewrite that copy too." },
      { t: "03:36", speaker: "Ravi Iyer", text: "And I'll build the sample-meeting state behind a flag next sprint." },
    ],
    extraction: {
      summary:
        "Onboarding v3 keeps the four-step flow but replaces the post-connect empty state, where 38% of users drop, with a sample meeting. Calendar permission copy gets rewritten to explain why access is needed.",
      actionItems: [
        { id: "a1", task: "Redesign the empty state around a sample meeting", owner: "Sofia Marquez", role: "Product Designer", dueTag: "This week" },
        { id: "a2", task: "Rewrite the calendar permission copy", owner: "Sofia Marquez", role: "Product Designer", dueTag: "This week" },
        { id: "a3", task: "Build sample-meeting state behind a flag", owner: "Ravi Iyer", role: "Frontend", dueTag: "Next sprint" },
        { id: "a4", task: "Set up A/B test against current onboarding", owner: "Lena Fischer", role: "Growth PM", dueTag: "Next sprint" },
      ],
    },
  },
];
