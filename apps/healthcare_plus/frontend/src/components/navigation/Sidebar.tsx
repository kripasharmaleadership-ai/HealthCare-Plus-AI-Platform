import { Link, NavLink } from "react-router-dom";
import type { ModuleDef } from "./moduleConfig";

export function Sidebar({ module }: { module: ModuleDef }) {
  return (
    <aside className={`sidebar accent-${module.accent}`} aria-label={`${module.label} navigation`}>
      <Link to="/dashboard" className="sidebar-back">
        &larr; All modules
      </Link>
      <div className="sidebar-module">
        <div className="module-chip">
          <module.icon size={20} />
        </div>
        <strong>{module.label}</strong>
      </div>
      <nav className="sidebar-nav">
        {module.pages.map((page) => (
          <NavLink key={page.to} to={page.to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            {page.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
