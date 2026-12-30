"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validators/auth";
import { auth, signOut } from "@/lib/auth";

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}) {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { name, email, password } = parsed.data;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with this email already exists." };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      role: "MCA Student / Job Seeker",
    },
  });

  return { success: true, userId: user.id };
}

export async function updateProfileAction(data: {
  name: string;
  role: string;
  emailReminders?: boolean;
  dailySummary?: boolean;
  reminderTiming?: string;
  defaultJobType?: string;
  currency?: string;
  resumeText?: string;
  resumeFileName?: string;
}) {
  const session = await auth();
  if (!session?.user?.email) return { error: "Unauthorized" };

  await prisma.user.update({
    where: { email: session.user.email },
    data: {
      name: data.name,
      role: data.role,
      ...(data.emailReminders !== undefined && {
        emailReminders: data.emailReminders,
      }),
      ...(data.dailySummary !== undefined && {
        dailySummary: data.dailySummary,
      }),
      ...(data.reminderTiming !== undefined && {
        reminderTiming: data.reminderTiming,
      }),
      ...(data.defaultJobType !== undefined && {
        defaultJobType: data.defaultJobType,
      }),
      ...(data.currency !== undefined && { currency: data.currency }),
      ...(data.resumeText !== undefined && { resumeText: data.resumeText }),
      ...(data.resumeFileName !== undefined && {
        resumeFileName: data.resumeFileName,
      }),
    },
  });

  revalidatePath("/settings");
  revalidatePath("/board");
  return { success: true };
}

export async function logoutAction() {
  await signOut({ redirectTo: "/login" });
}

export async function deleteAccountAction() {
  const session = await auth();
  if (!session?.user?.email) return { error: "Unauthorized" };

  await prisma.user.delete({
    where: { email: session.user.email },
  });
  await signOut({ redirectTo: "/register" });
  return { success: true };
}