import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./DashboardPage.scss";

function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <header className="dashboard-page__header">
        <h1>Welcome back, {user?.name ?? "adventurer"}</h1>
        <p>
          Create and manage your Munchkin and Dungeons & Dragons characters — track their race,
          class, attributes, spells, and gear in one archive.
        </p>
        <Link to="/dashboard/characters/new" className="dashboard-page__cta">
          + Create character
        </Link>
      </header>

      <section className="dashboard-page__future" aria-labelledby="future-title">
        <h2 id="future-title">Coming soon</h2>
        <ul>
          <li>Campaign creation and management for Game Masters</li>
          <li>Inviting players to join a shared campaign</li>
          <li>Creating and managing NPCs within a campaign</li>
        </ul>
      </section>
    </div>
  );
}

export default DashboardPage;