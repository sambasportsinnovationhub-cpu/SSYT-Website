import TeamMemberCard from "./TeamMemberCard";
import { LEADERSHIP } from "../data/team";

// The leadership structure: each `ownRow` entry (the Patron, then the Senior
// Strategic Partnerships Advisor) on its own centred row, with the executive
// team beneath. Used on Home and on /team.
function LeadershipGrid() {
  const solo = LEADERSHIP.filter((p) => p.ownRow);
  const executives = LEADERSHIP.filter((p) => !p.ownRow);
  return (
    <>
      {solo.map((person) => (
        <div className="row g-4 justify-content-center mb-4" key={person.name}>
          <div className="col-lg-3 col-md-6">
            <TeamMemberCard member={person} />
          </div>
        </div>
      ))}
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
