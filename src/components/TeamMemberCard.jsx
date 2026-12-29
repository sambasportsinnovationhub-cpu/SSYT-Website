// One person card, shared by the Home "Leadership Structure" section and the
// /team page. variant="leadership" -> red role text and avatar ring;
// variant="team" -> gold role text and avatar ring (theme.css). Name styling
// is identical for both. No social-media icons by design.
function TeamMemberCard({ member, variant = "leadership" }) {
  const isTeam = variant === "team";
  return (
    <div className="card h-100 border-0 rounded-4 shadow-sm text-center hover-lift">
      <div className="card-body pt-4">
        <img
          loading="lazy"
          className={`team-avatar ${isTeam ? "team-avatar-gold" : ""} rounded-circle mx-auto mb-3`}
          src={`/img/${member.img}`}
          alt={`${member.name}, ${member.role}`}
          width={64}
          height={64}
          style={{ width: 64, height: 64, objectFit: "cover" }}
        />
        <h5>{member.name}</h5>
        <p className={`${isTeam ? "text-brand-gold" : "text-danger"} mb-0`}>{member.role}</p>
      </div>
    </div>
  );
}

export default TeamMemberCard;
