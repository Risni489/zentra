import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";
import { useAuth } from "../components/AuthProvider.jsx";

export default function Stores() {
  const { user } = useAuth();
  const [stores, setStores] = useState([]);
  const [storeName, setStoreName] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function loadStores() {
    if (!supabase || !user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("stores")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setStores(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadStores();
  }, [user]);

  async function createStore(event) {
    event.preventDefault();
    setMessage("");

    if (!supabase || !user) {
      setMessage("Please sign in first.");
      return;
    }

    const slug = storeName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    if (!slug) {
      setMessage("Please enter a valid store name.");
      return;
    }

    const { error } = await supabase.from("stores").insert({
      name: storeName.trim(),
      slug,
      owner_id: user.id,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setStoreName("");
      setMessage("Store created successfully!");
      await loadStores();
    }
  }

  return (
    <div className="stores-page">
      <div className="page-heading">
        <div>
          <h1>My Stores</h1>
          <p>Create and manage your online stores.</p>
        </div>
      </div>

      <form onSubmit={createStore} className="store-form">
        <input
          type="text"
          value={storeName}
          onChange={(event) => setStoreName(event.target.value)}
          placeholder="Enter your store name"
          required
        />
        <button type="submit">Create Store</button>
      </form>

      {message && <p className="form-message">{message}</p>}

      <div className="store-list">
        <h2>Your Stores</h2>

        {loading ? (
          <p>Loading stores...</p>
        ) : stores.length === 0 ? (
          <p>No stores created yet.</p>
        ) : (
          stores.map((store) => (
            <div className="store-card" key={store.id}>
              <h3>{store.name}</h3>
              <p>Store URL: {store.slug}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
