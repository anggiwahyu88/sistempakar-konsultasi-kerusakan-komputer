import { notFound } from "next/navigation";
import { getKerusakanData } from "./action";
import KerusakanClient from "./KerusakanClient";
import SideBar from "@/Components/SideBar";
import { getSession } from "@/lib/sesion";
import '../menuStyle.css'

export default async function Page() {
  const data = await getKerusakanData();
  const session = await getSession();
  if (!session) {
    notFound();
  }
  return (
    <div className="dashboard">
      <SideBar />
      <KerusakanClient initialData={data} />
    </div>
  );
}