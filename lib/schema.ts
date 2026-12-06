// Shape of one extraction. Replay-only now, so plain types replace the runtime (zod) schema.
export type DueTag = "Today" | "This week" | "Next sprint" | "This quarter" | "No date";

export type ActionItem = {
  id: string;
  task: string;
  owner: string;
  role: string;
  dueTag: DueTag;
};

export type Extraction = {
  summary: string;
  actionItems: ActionItem[];
};
