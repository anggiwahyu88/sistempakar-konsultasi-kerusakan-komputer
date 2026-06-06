import { getSession } from "@/lib/sesion";
import { getRuleData } from "./action";
import RuleClient from "./RuleClient";
import SideBar from "@/Components/SideBar";
import { notFound } from "next/navigation";
import '../menuStyle.css'
export default async function RulePage() {
  const { rules, gejalas, kerusakans } = await getRuleData();
  const session = await getSession();
  if (!session) {
    notFound();
  }
  return (
    <div className="dashboard">
      <SideBar />
      <RuleClient
        initialRules={rules}
        gejalas={gejalas}
        kerusakans={kerusakans}
      />
    </div>
  );
}