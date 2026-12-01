export default function ProjectKaart({ project }) {
    return (
       <>
        <article className = {project.kaartKlasse}>
             <div className = {project.imageKlasse}> 
             <img src = {project.afbeelding} alt={project.alt}></img>
             </div>

            <div className = {project.descKlasse}>
            <h3>{project.titel}</h3>
            <p>{project.beschrijving}</p>
            <a href = {project.link}><strong>View project</strong></a>
            </div>
        </article>
      </>
    );
}