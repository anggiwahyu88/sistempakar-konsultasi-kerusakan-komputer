import { prisma } from "@/lib/db";
import { getSession } from "@/lib/sesion";
import SideBar from "@/Components/SideBar"; 
import { notFound } from "next/navigation";
import './appStyle.css'

export default async function DashboardAdminPage() {
  const [totalGejala, totalKerusakan, totalRule] = await Promise.all([
    prisma.gejala.count(),
    prisma.kerusakan.count(),
    prisma.rule.count(),
  ]);

  const session = await getSession();
  
  if (!session) {
    notFound();
  }
  const username = session.username || "Admin";
  const initial = username.charAt(0).toUpperCase();

  return (
    <div className="dashboard">
      <SideBar />

      <main className="content">
        <div className="header">
          <div>
            <h1>Dashboard Admin</h1>
            <p>Sistem Pakar Diagnosa Kerusakan Komputer</p>
          </div>

          <div className="profile">{initial}</div>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Data Gejala</h3>
            <h2>{totalGejala}</h2>
            <p>Total gejala tersimpan</p>
          </div>

          <div className="card">
            <h3>Data Kerusakan</h3>
            <h2>{totalKerusakan}</h2>
            <p>Total kerusakan</p>
          </div>

          <div className="card">
            <h3>Data Rule</h3>
            <h2>{totalRule}</h2>
            <p>Total rule sistem</p>
          </div>
        </div>
      </main>
    </div>
  );
}