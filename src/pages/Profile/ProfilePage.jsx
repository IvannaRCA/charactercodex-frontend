import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getCharacters } from "../../api/apiCharacter";
import StatCard from "../../components/StatCard/StatCard";
import EditProfileForm from "../../components/EditProfileForm/EditProfileForm";
import "./ProfilePage.scss";

function getInitials(name) {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [totalCharacters, setTotalCharacters] = useState(null);

  useEffect(() => {
    getCharacters()
      .then((list) => setTotalCharacters(list.length))
      .catch(() => setTotalCharacters(0));
  }, []);

  return (
    <div className="profile-page">
      <header className="profile-page__header">
        <div className="profile-page__avatar" aria-hidden="true">
          {getInitials(user?.name)}
        </div>
        <div className="profile-page__identity">
          <h1>{user?.name ?? "Unknown"}</h1>
          <p>{user?.roles?.[0]?.toLowerCase() ?? "guest"}</p>
        </div>
      </header>

      <section className="profile-page__stats" aria-label="Account statistics">
        <StatCard label="Total Characters" value={totalCharacters ?? "…"} />
        <StatCard label="Account Role" value={user?.roles?.[0] ?? "USER"} />
      </section>

      <section className="profile-page__details" aria-labelledby="details-title">
        <div className="profile-page__section-header">
          <h2 id="details-title">Account details</h2>
          {!isEditing && (
            <button type="button" className="profile-page__edit-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
          )}
        </div>

        {isEditing ? (
          <EditProfileForm onCancel={() => setIsEditing(false)} onSuccess={() => setIsEditing(false)} />
        ) : (
          <dl className="profile-page__detail-list">
            <div className="profile-page__detail-row">
              <dt>Name</dt>
              <dd>{user?.name}</dd>
            </div>
            <div className="profile-page__detail-row">
              <dt>Email</dt>
              <dd>{user?.email}</dd>
            </div>
          </dl>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;