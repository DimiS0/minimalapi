import { useAuth } from "../me/Authcontext";

export default function ProjectKaart({ project }) {
  const {isAdmin} = useAuth();
    return (
       <>
        <article className = "project-card1">
             <div className = "project-image"> 
             <img src = {project.afbeedling} alt={project.alt}></img>
             </div>

            <div className = "project-description">
            {isAdmin? (<button type="button" className="BewerkenButton" onClick={() =>{}}>⋮</button>): null}
            <h3>{project.title}</h3>
            <p>{project.beschrijving}</p>
            <a href = {project.projectLink}><strong>View project</strong></a>
            </div>
        </article>
      </>
    );
}