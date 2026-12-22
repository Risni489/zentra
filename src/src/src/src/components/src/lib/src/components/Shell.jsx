import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthProvider.jsx";
import { supabase } from "../lib/supabase.js";

const menuItems = [
  { label: "Dashboard", path: "/" },
  { label: "My Stores", path: "/stores" },
  { label: "Products", path: "/products" },
  { label: "Orders", path: "/orders" },
  { label: "Customers", path: "/customers" },
  { label: "Billing", path: "/billing" },
  { label: "Settings", path: "/settings" },
];

export default function Shell({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    if (supabase) {
      await supabase.auth.signOut();
    }
    navigate("/");
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <h2>Zentra</h2>
          <span>SAAS PLATFORM</span>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          Sign Out
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h3>Welcome to Zentra</h3>
            <p>{user?.email || "Your workspace"}</p>
          </div>
        </header>

        <section className="page-content">
          {children}
        </section>
      </main>
    </div>
  );
}
