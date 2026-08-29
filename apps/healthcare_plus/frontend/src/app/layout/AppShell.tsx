import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "../../components/navigation/Sidebar";
import { TopBar } from "../../components/navigation/TopBar";
import { Breadcrumbs } from "../../components/navigation/Breadcrumbs";
import { findModuleForPath } from "../../components/navigation/moduleConfig";

export function AppShell() {
  const location = useLocation();
  const activeModule = findModuleForPath(location.pathname);

  return (
    <div className={`app-shell ${activeModule ? "with-sidebar" : "no-sidebar"}`}>
      {activeModule ? <Sidebar module={activeModule} /> : null}
      <div className="app-main-column">
        <TopBar />
        <main className="app-main">
          <Breadcrumbs />
          <Outlet />
        </main>
      </div>
    </div>
  );
}
