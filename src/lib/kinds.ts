export const EXPERIENCE_KINDS = ["work", "education"] as const;

export const KIND_LABELS: Record<(typeof EXPERIENCE_KINDS)[number], string> = {
  work: "Pekerjaan",
  education: "Pendidikan",
};
