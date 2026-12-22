import { useAuth } from "../components/AuthProvider.jsx";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Manage your online business with Zentra.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Stores</span>
          <h2>0</h2>
          <p>Your online stores</p>
        </div>

        <div className="stat-card">
          <span>Total Products</span>
          <h2>0</h2>
          <p>Products listed</p>
        </div>

        <div className="stat-card">
          <span>Total Orders</span>
          <h2>0</h2>
          <p>Customer orders</p>
        </div>

        <div className="stat-card">
          <span>Subscription</span>
          <h2>Free</h2>
          <p>Current plan</p>
        </div>
      </div>

      <div className="welcome-card">
        <h2>Welcome to Zentra! 🎉</h2>
        <p>
          Your SaaS workspace is ready to get started.
        </p>
        <p>
          Signed in as: {user?.email || "User"}
        </p>
      </div>
    </div>
  );
}
