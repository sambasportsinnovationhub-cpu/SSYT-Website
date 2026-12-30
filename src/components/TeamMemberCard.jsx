// One person card, shared by the Home "Leadership Structure" section and the
// /team page. variant="leadership" -> red role text and avatar ring;
// variant="team" -> gold role text and avatar ring (theme.css). Name styling
// is identical for both. No social-media icons by design.
// Every person photo has a 128px copy next to it (<name>-128.jpg) for the
// small avatars; the 256px original is used on high-density screens. encodeURI
// because a few file names contain spaces, which would break srcset parsing.
export function avatarSrcSet(img) {
  const small = img.replace(/\.jpg$/, "-128.jpg");
  return `${encodeURI(`/img/${small}`)} 128w, ${encodeURI(`/img/${img}`)} 256w`;
}

function TeamMemberCard({ member, variant = "leadership" }) {
  const isTeam = variant === "team";
  return (
    <div className="card h-100 border-0 rounded-4 shadow-sm text-center hover-lift">
      <div className="card-body pt-4">
        <img
          loading="lazy"
          className={`team-avatar ${isTeam ? "team-avatar-gold" : ""} rounded-circle mx-auto mb-3`}
          src={`/img/${member.img}`}
          srcSet={avatarSrcSet(member.img)}
          sizes="96px"
          alt={`${member.name}, ${member.role}`}
          width={96}
          height={96}
          style={{ width: 96, height: 96, objectFit: "cover" }}
        />
        {/* h3 styled as h5: the cards sit under a section h2, and skipping
            straight to h5 breaks the heading order screen readers rely on.
            Leadership roles use the darker brand red (text-brand-red) because
            --primary-red text on white is below the 4.5:1 contrast minimum. */}
        <h3 className="h5">{member.name}</h3>
        <p className={`${isTeam ? "text-brand-gold" : "text-brand-red"} mb-0`}>{member.role}</p>
      </div>
    </div>
  );
}

export default TeamMemberCard;
