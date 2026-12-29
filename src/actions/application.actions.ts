"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import {
  applicationSchema,
  type ApplicationInput,
} from "@/lib/validators/application";

async function getCurrentUserId() {
  const session = await auth();
  if (!session?.user?.email) return null;
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { id: true },
  });
  return user?.id ?? null;
}

export async function createApplication(input: ApplicationInput) {
  const data = applicationSchema.parse(input);
  const userId = await getCurrentUserId();

  const app = await prisma.jobApplication.create({
    data: {
      userId,
      company: data.companyName,
      role: data.jobTitle,
      location: data.location,
      jobType: data.jobType,
      status: data.status,
      appliedAt: new Date(data.applicationDate),
      salaryMin: data.salaryMin,
      salaryMax: data.salaryMax,
      jobUrl: data.jobUrl || null,
      source: data.source,
      notes: data.notes,
      followUpEnabled: data.followUpEnabled ?? true,
      followUpDate: data.followUpDate ? new Date(data.followUpDate) : null,
      resumeText: data.resumeText || null,
      resumeFileName: data.resumeFileName || null,
      position: 1000,
    },
  });

  revalidatePath("/board");
  revalidatePath("/dashboard");
  revalidatePath("/interviews");
  return app;
}

export async function updateApplication(id: string, input: ApplicationInput) {
  const data = applicationSchema.parse(input);

  const app = await prisma.jobApplication.update({
    where: { id },
    data: {
      company: data.companyName,
      role: data.jobTitle,
      location: data.location,
      jobType: data.jobType,
      status: data.status,
      appliedAt: new Date(data.applicationDate),
      salaryMin: data.salaryMin,
      salaryMax: data.salaryMax,
      jobUrl: data.jobUrl || null,
      source: data.source,
      notes: data.notes,
      followUpEnabled: data.followUpEnabled ?? true,
      followUpDate: data.followUpDate ? new Date(data.followUpDate) : null,
      resumeText: data.resumeText || null,
      resumeFileName: data.resumeFileName || null,
    },
  });

  revalidatePath("/board");
  revalidatePath("/dashboard");
  revalidatePath("/applications");
  revalidatePath(`/applications/${id}`);
  return app;
}

export async function moveApplication(params: {
  id: string;
  status: string;
  position: number;
}) {
  await prisma.jobApplication.update({
    where: { id: params.id },
    data: {
      status: params.status,
      position: params.position,
    },
  });
  revalidatePath("/board");
}

export async function deleteApplication(id: string) {
  await prisma.jobApplication.delete({ where: { id } });
  revalidatePath("/board");
  revalidatePath("/dashboard");
  revalidatePath("/applications");
}
