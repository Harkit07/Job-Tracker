"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  interviewSchema,
  type InterviewInput,
} from "@/lib/validators/interview";

export async function createInterview(input: InterviewInput) {
  const data = interviewSchema.parse(input);
  const interview = await prisma.interview.create({
    data: {
      applicationId: data.applicationId,
      roundName: data.roundName,
      interviewer: data.interviewer || null,
      scheduledAt: new Date(data.scheduledAt),
      meetingUrl: data.meetingUrl || null,
      prepNotes: data.prepNotes || null,
      completed: data.completed,
    },
  });
  revalidatePath("/interviews");
  revalidatePath("/dashboard");
  revalidatePath("/board");
  revalidatePath(`/applications/${data.applicationId}`);
  return interview;
}

export async function toggleInterviewCompleted(id: string, completed: boolean) {
  await prisma.interview.update({
    where: { id },
    data: { completed },
  });
  revalidatePath("/interviews");
  revalidatePath("/dashboard");
}

export async function deleteInterview(id: string) {
  await prisma.interview.delete({ where: { id } });
  revalidatePath("/interviews");
  revalidatePath("/dashboard");
}
