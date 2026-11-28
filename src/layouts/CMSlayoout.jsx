import { Outlet } from "react-router";
import SideBar from "../components/common/Sidebar/index";

function CMSlayoout() {
  return (
    <div className="flex w-full min-h-screen gap-6">

      <aside className="shrink-0">
        <SideBar />
      </aside>

      <main className="flex-1 min-w-0 py-4  translate-x-2.5 px-4">
        <Outlet />
      </main>

    </div>
  );
}

export default CMSlayoout;