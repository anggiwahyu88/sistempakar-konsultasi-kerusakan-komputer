import { getSession } from "@/lib/sesion";
import { getGejalaData } from "./action";
import { notFound } from "next/navigation";
import GejalaClient from "./GejalaClient";
import SideBar from "@/Components/SideBar";
import '../menuStyle.css'


export default async function Page() {
  const data = await getGejalaData();

    const session = await getSession();
    if (!session) {
      notFound();
    }
  return (
    <div className="dashboard">
      <SideBar />
      <GejalaClient initialData={data} />
    </div>
  );
}