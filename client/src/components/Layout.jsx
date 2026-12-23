import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-dot" />
            <span>BugPulse</span>
          </div>
          <nav className="nav-links" aria-label="Main Navigation">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              Dashboard
            </NavLink>
            <NavLink to="/bugs" end className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              Bugs List
            </NavLink>
            <NavLink to="/bugs/new" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              + Report Bug
            </NavLink>
            <NavLink to="/board" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              Sprint Board
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="main-container">
        <Outlet />
      </main>
    </div>
  );
}
