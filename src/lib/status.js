export const ENQUIRY_STATUSES = ["new", "contacted", "scheduled", "completed", "rejected"];

export const ENQUIRY_STATUS = {
  new: { label: "New", cls: "bg-chroma text-white" },
  contacted: { label: "Contacted", cls: "bg-butter text-ink" },
  scheduled: { label: "Scheduled", cls: "bg-ink text-white" },
  completed: { label: "Completed", cls: "bg-ok/12 text-ok" },
  rejected: { label: "Rejected", cls: "bg-danger/10 text-danger" },
};

export const VIDEO_STATUS = {
  published: { label: "Published", cls: "bg-ok/12 text-ok" },
  draft: { label: "Draft", cls: "bg-ink/8 text-mute" },
};

export const container = "mx-auto w-full max-w-[80rem] px-5 sm:px-8";
export const ease = [0.22, 1, 0.36, 1];
