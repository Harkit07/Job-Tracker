import { z } from "zod";

export const interviewSchema = z.object({
  applicationId: z.string().min(1, "Application is required"),
  roundName: z.string().min(2, "Round name is required"),
  interviewer: z.string().optional(),
  scheduledAt: z.string().min(1, "Date & time is required"),
  meetingUrl: z.union([z.url(), z.literal("")]).optional(),
  prepNotes: z.string().optional(),
  completed: z.boolean().default(false),
});

export type InterviewInput = z.infer<typeof interviewSchema>;
