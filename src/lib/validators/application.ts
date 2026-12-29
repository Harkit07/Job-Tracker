import { z } from "zod";

export const STATUSES = [
  "Wishlist",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
] as const;

export const JOB_TYPES = ["Remote", "Hybrid", "Onsite"] as const;
export const SOURCES = ["LinkedIn", "Referral", "Direct", "GitHub"] as const;

export const applicationSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  location: z.string().optional(),
  jobType: z.enum(JOB_TYPES),
  status: z.enum(STATUSES),
  applicationDate: z.string().min(1, "Application date is required"),
  salaryMin: z.number().nonnegative().optional(),
  salaryMax: z.number().nonnegative().optional(),
  jobUrl: z.union([z.url("Invalid URL"), z.literal("")]).optional(),
  source: z.enum(SOURCES),
  followUpEnabled: z.boolean().optional().default(true),
  followUpDate: z.string().optional(),
  notes: z.string().optional(),
  resumeText: z.string().optional(),
  resumeFileName: z.string().optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
