"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getGejalaData() {
  const data = await prisma.gejala.findMany({
    orderBy: { kdgejala: "asc" },
  });

  return data.map((item) => ({
    kdgejala: item.kdgejala,
    gejala: item.gejalakerusakan,
    kategori: item.kategori,
  }));
}

export async function saveGejala(formData: FormData) {
  const kdgejala = formData.get("kdgejala") as string;
  const gejalakerusakan = formData.get("gejala") as string; 
  const kategori = formData.get("kategori") as string || "Umum";
  const editId = formData.get("editId") as string; 

  if (!kdgejala || !gejalakerusakan) {
    throw new Error("Semua field wajib diisi");
  }

  if (editId) {
    await prisma.gejala.update({
      where: { kdgejala: editId },
      data: {
        kdgejala,
        gejalakerusakan,
        kategori,
      },
    });
  } else {
    // Cek duplikat
    const exists = await prisma.gejala.findUnique({ where: { kdgejala } });
    if (exists) {
      throw new Error("Kode gejala sudah ada");
    }

    await prisma.gejala.create({
      data: {
        kdgejala,
        gejalakerusakan,
        kategori,
      },
    });
  }

  revalidatePath("/dashboard/gejala");
  return { success: true };
}

export async function deleteGejala(kdgejala: string) {
  await prisma.gejala.delete({ where: { kdgejala } });
  revalidatePath("/dashboard/gejala");
  return { success: true };
}