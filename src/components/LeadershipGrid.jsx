import TeamMemberCard from "./TeamMemberCard";
import { LEADERSHIP } from "../data/team";

// The leadership structure: the Patron on her own centred row, with the
// executive team beneath. Used on Home and on /team.
function LeadershipGrid() {
  const [patron, ...executives] = LEADERSHIP;
  return (
    <>
      <div className="row g-4 justify-content-center mb-4">
        <div className="col-lg-3 col-md-6">
          <TeamMemberCard member={patron} />
        </div>
      </div>
      <div className="row g-4 justify-content-center">
        {executives.map((leader) => (
          <div className="col-lg-3 col-md-6" key={leader.name}>
            <TeamMemberCard member={leader} />
          </div>
        ))}
      </div>
    </>
  );
}

export default LeadershipGrid;
