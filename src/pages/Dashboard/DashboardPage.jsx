import { useAuth } from "../../context/AuthContext";
import "./DashboardPage.scss";

function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <header className="dashboard-page__header">
        <h1>Welcome, {user?.name ?? "adventurer"}</h1>
        <p>Your chronicles await your command.</p>
      </header>

      <section className="dashboard-page__empty" aria-labelledby="empty-title">
        <div className="dashboard-page__empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M5 4.5h9.5A2.5 2.5 0 0 1 17 7v13H7A2.5 2.5 0 0 1 4.5 17.5v-11A2 2 0 0 1 6.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 8h6M7 11.5h6" strokeLinecap="round" />
            <path d="M17 7h2.5v12A1.5 1.5 0 0 1 18 20.5h-1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 id="empty-title">No characters yet</h2>
        <p>Your codex is empty. Once character creation is ready, your first entry will appear here.</p>
      </section>
    </div>
  );
}

export default DashboardPage;