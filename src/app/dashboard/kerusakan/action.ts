"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getKerusakanData() {
  const data = await prisma.kerusakan.findMany({
    orderBy: { kdkerusakan: "asc" },
  });

  return data.map((item) => ({
    kdkerusakan: item.kdkerusakan,
    kerusakan: item.kerusakan,
    solusi: item.solusi,
  }));
}

export async function saveKerusakan(formData: FormData) {
  const kdkerusakan = formData.get("kdkerusakan") as string;
  const kerusakan = formData.get("kerusakan") as string;
  const solusi = formData.get("solusi") as string;
  const editId = formData.get("editId") as string;

  if (!kdkerusakan || !kerusakan || !solusi) {
    throw new Error("Semua field wajib diisi");
  }

  if (editId) {
    await prisma.kerusakan.update({
      where: { kdkerusakan: editId },
      data: { kdkerusakan, kerusakan, solusi },
    });
  } else {
    const exists = await prisma.kerusakan.findUnique({
      where: { kdkerusakan },
    });
    if (exists) {
      throw new Error("Kode kerusakan sudah ada");
    }

    await prisma.kerusakan.create({
      data: { kdkerusakan, kerusakan, solusi },
    });
  }

  revalidatePath("/dashboard/kerusakan");
  return { success: true };
}

export async function deleteKerusakan(kdkerusakan: string) {
  await prisma.kerusakan.delete({ where: { kdkerusakan } });
  revalidatePath("/dashboard/kerusakan");
  return { success: true };
}