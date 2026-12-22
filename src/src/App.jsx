
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./components/AuthProvider.jsx";
import Shell from "./components/Shell.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Stores from "./pages/Stores.jsx";
import Placeholder from "./pages/Placeholder.jsx";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading-screen">Loading Zentra…</div>;

  if (!user) return <Login />;

  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/products" element={<Placeholder title="Products" description="Add and manage products for your stores." />} />
        <Route path="/orders" element={<Placeholder title="Orders" description="Review and manage customer orders." />} />
        <Route path="/customers" element={<Placeholder title="Customers" description="Your customer directory will appear here." />} />
        <Route path="/billing" element={<Placeholder title="Billing" description="Manage your Zentra subscription and invoices." />} />
        <Route path="/settings" element={<Placeholder title="Settings" description="Configure your account and workspace." />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
