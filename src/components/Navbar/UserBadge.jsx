import "./UserBadge.scss";

function getInitials(name) {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function UserBadge({ user }) {
  return (
    <div className="user-badge">
      <div className="user-badge__avatar" aria-hidden="true">
        {getInitials(user?.name)}
      </div>
      <div className="user-badge__info">
        <span className="user-badge__name">{user?.name ?? "Unknown"}</span>
        <span className="user-badge__role">
          {user?.roles?.[0]?.toLowerCase() ?? "guest"}
        </span>
      </div>
    </div>
  );
}

export default UserBadge;