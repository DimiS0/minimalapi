import { useAuth } from "../me/Authcontext";
import { useState } from "react";
import Blogsettings from "./projectsettings";
import Dialoog from "./dialoog";

export default function ProjectKaart({ project, onOpslaan, onVerwijder }) {
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);             
  const [bewerkOpen, setBewerkOpen] = useState(false); 

  async function verwijderen() {
    setOpen(false);

    try {
      await onVerwijder(project.id);
    } catch {
      alert("Verwijderen mislukt.");
    }
  }

  return (
    <article className="project-card1">
      <div className="project-image">
        <img src={project.afbeedling} alt={project.alt} />
      </div>

      <div className="project-description">
        {isAdmin && (
          <div className="bewerken-wrapper">
            <button type="button" className="BewerkenButton" onClick={() => setOpen(!open)}>⋮</button>
            {open && (
              <Blogsettings
                onBewerk={() => { setOpen(false); setBewerkOpen(true); }}
                onVerwijder={verwijderen}
              />
            )}
          </div>
        )}

        <h3>{project.title}</h3>
        <p>{project.beschrijving}</p>
        <a href={project.projectLink}><strong>View project</strong></a>
      </div>

      {bewerkOpen && (
        <Dialoog project={project} onOpslaan={onOpslaan} onClose={() => setBewerkOpen(false)} />
      )}
    </article>
  );
}