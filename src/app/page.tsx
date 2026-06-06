import { getGejalaList } from "./action";
import DiagnosaClient from "./DiagnosaClient";
import './App.css'

export default async function DiagnosaPage() {
  const gejalaList = await getGejalaList();

  return (
    <div className="diagnosa-page">
      <header className="hero">
        <h1>Sistem Pakar Diagnosa Kerusakan Komputer</h1>
        <p>
          Pilih gejala yang dialami komputer untuk mendapatkan hasil diagnosa
          dan solusi perbaikan.
        </p>
      </header>

      <DiagnosaClient gejalaList={gejalaList} />
    </div>
  );
}