"use server";

import { getSession } from "@/lib/sesion";
import { redirect } from "next/navigation";

export async function logoutAction() {
  const session = await getSession();
  session.destroy();
  redirect("/login");
}