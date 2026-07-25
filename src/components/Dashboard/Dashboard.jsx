import { Outlet } from "react-router-dom";
import Sidebar from "../Navbar/desktop/Sidebar";
import MobileNav from "../Navbar/mobile/MobileNav";
import "./Dashboard.scss";

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <MobileNav />
      <div className="dashboard-layout__content">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;