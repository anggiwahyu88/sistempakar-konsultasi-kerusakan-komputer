"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logoutAction } from "./action";
import "./sidebarStyle.css";

const SideBar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();
    localStorage.removeItem("username");
    router.push("/login");
  };

  return (
    <aside className="sidebar">
      <h2 className="logo">Admin Panel</h2>

      <div className="menu">
        <Link
          href="/dashboard"
          className={pathname === "/dashboard" ? "active" : ""}
        >
          Dashboard
        </Link>
        <Link
          href="/dashboard/gejala"
          className={pathname === "/dashboard/gejala" ? "active" : ""}
        >
          Data Gejala
        </Link>
        <Link
          href="/dashboard/kerusakan"
          className={pathname === "/dashboard/kerusakan" ? "active" : ""}
        >
          Data Kerusakan
        </Link>
        <Link
          href="/dashboard/rule"
          className={pathname === "/dashboard/rule" ? "active" : ""}
        >
          Data Rule
        </Link>
        <a href="#" className="logout" onClick={handleLogout}>
          Logout
        </a>
      </div>
    </aside>
  );
};

export default SideBar;