export default function ProjectKaart({ project }) {
    return (
       <>
        <article className = "project-card1">
             <div className = "project-image"> 
             <img src = {project.afbeedling} alt={project.alt}></img>
             </div>

            <div className = "project-description">
            <h3>{project.title}</h3>
            <p>{project.beschrijving}</p>
            <a href = {project.projectLink}><strong>View project</strong></a>
            </div>
        </article>
      </>
    );
}