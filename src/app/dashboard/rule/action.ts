"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getRuleData() {
  const [rules, gejalas, kerusakans] = await Promise.all([
    prisma.rule.findMany({
      include: { kerusakan: true },
      orderBy: { kdrule: "asc" },
    }),
    prisma.gejala.findMany({ orderBy: { kdgejala: "asc" } }),
    prisma.kerusakan.findMany({ orderBy: { kdkerusakan: "asc" } }),
  ]);

  const formattedRules = rules.map((rule) => {
    const gejalaCodes: string[] = rule.kdgejala as string[];
    const namaGejala = gejalaCodes
      .map((code) => gejalas.find((g) => g.kdgejala === code)?.gejalakerusakan ?? code)
      .filter(Boolean);

    return {
      kdrule: rule.kdrule,
      kdkerusakan: rule.kdkerusakan,
      kerusakan: rule.kerusakan.kerusakan,
      gejala: gejalaCodes,
      namaGejala,
    };
  });

  return {
    rules: formattedRules,
    gejalas: gejalas.map((g) => ({
      kdgejala: g.kdgejala,
      nama: g.gejalakerusakan,
    })),
    kerusakans: kerusakans.map((k) => ({
      kdkerusakan: k.kdkerusakan,
      nama: k.kerusakan,
    })),
  };
}

export async function saveRule(formData: FormData) {
  const kdrule = formData.get("kdrule") as string;
  const kdkerusakan = formData.get("kdkerusakan") as string;
  const gejalaList = formData.getAll("kdgejala") as string[];
  const editId = formData.get("editId") as string;

  if (!kdrule || !kdkerusakan || gejalaList.length === 0) {
    throw new Error("Semua field wajib diisi");
  }

  const gejalaJson = JSON.stringify(gejalaList);

  if (editId) {
    await prisma.rule.update({
      where: { kdrule: editId },
      data: { kdkerusakan, kdgejala: gejalaJson },
    });
  } else {
    const exists = await prisma.rule.findUnique({ where: { kdrule } });
    if (exists) throw new Error("Kode rule sudah ada");

    await prisma.rule.create({
      data: { kdrule, kdkerusakan, kdgejala: gejalaJson },
    });
  }

  revalidatePath("/dashboard/rule");
  return { success: true };
}

export async function deleteRule(kdrule: string) {
  await prisma.rule.delete({ where: { kdrule } });
  revalidatePath("/dashboard/rule");
  return { success: true };
}