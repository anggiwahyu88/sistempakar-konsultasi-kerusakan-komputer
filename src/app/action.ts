"use server";

import { prisma } from "@/lib/db";

interface DiagnosaResult {
  kdkerusakan: string;
  kerusakan: string;
  solusi: string;
  matchCount: number;
  totalGejala: number;
  confidencePercent: number;
  gejalaCocok: string[]; 
}

export async function getGejalaList() {
  const data = await prisma.gejala.findMany({
    orderBy: { kdgejala: "asc" },
  });
  return data.map((g) => ({
    kdgejala: g.kdgejala,
    nama: g.gejalakerusakan,
  }));
}

export async function diagnosaAction(selectedKdGejala: string[]) {
  if (selectedKdGejala.length === 0) {
    throw new Error("Pilih minimal satu gejala terlebih dahulu.");
  }

  const rules = await prisma.rule.findMany({
    include: { kerusakan: true },
  });

  if (rules.length === 0) {
    throw new Error("Belum ada data rule di database.");
  }

  let bestResult: DiagnosaResult | null = null;
  let maxMatch = -1;
  let bestConfidence = 0;

  for (const rule of rules) {
    const ruleGejala: string[] = rule.kdgejala as string[];

    const matchCount = ruleGejala.filter((kode) =>
      selectedKdGejala.includes(kode)
    ).length;

    if (matchCount === 0) continue;

    const total = ruleGejala.length;
    const confidence = matchCount / total;

    if (
      matchCount > maxMatch ||
      (matchCount === maxMatch && confidence > bestConfidence)
    ) {
      maxMatch = matchCount;
      bestConfidence = confidence;

      const gejalaCocok = await prisma.gejala.findMany({
        where: {
          kdgejala: { in: ruleGejala.filter((kode) => selectedKdGejala.includes(kode)) },
        },
        select: { gejalakerusakan: true },
      });

      bestResult = {
        kdkerusakan: rule.kdkerusakan,
        kerusakan: rule.kerusakan.kerusakan,
        solusi: rule.kerusakan.solusi,
        matchCount,
        totalGejala: total,
        confidencePercent: Math.round(confidence * 100),
        gejalaCocok: gejalaCocok.map((g) => g.gejalakerusakan),
      };
    }
  }

  if (!bestResult) {
    throw new Error("Tidak ditemukan kerusakan yang cocok dengan gejala yang dipilih.");
  }

  return bestResult;
}