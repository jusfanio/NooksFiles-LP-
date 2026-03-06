export interface CallDisposition {
  label: string;
  color?: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning";
}

export interface CallHighlightEntry {
  id: string;
  name: string;
  title: string;
  company: string;
  duration: string;
  date: string;
  dispositions: CallDisposition[];
  insights: string[];
  viewCallUrl?: string;
}

export interface CallHighlightColumn {
  title: string;
  variant: "positive" | "coachable";
  calls: CallHighlightEntry[];
}
