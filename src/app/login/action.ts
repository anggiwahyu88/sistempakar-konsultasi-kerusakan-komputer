"use server";

import { prisma } from "@/lib/db";
import { getSession } from "@/lib/sesion";


export async function loginAction(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    throw new Error("Semua field wajib diisi");
  }

  const user = await prisma.user.findUnique({
    where: { username },
  });

  if (!user) {
    throw new Error("Username atau password salah");
  }

  if (password != user.password) {
    throw new Error("Username atau password salah");
  }

  const session = await getSession();
  session.userId = user.id;
  session.username = user.username;
  await session.save();

  return { success: true, username: user.username };
}