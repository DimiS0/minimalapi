import { useState } from 'react'
import ProjectKaart from "../Pages/projectkaart"
import "../Pages/style2.css"

const projecten = [
    {
    titel: "Hotel simulator",
    beschrijving: "simulating a real life hotel with events",
    afbeelding: "image.png",
    alt: "Een screenshot van een 2d hotel layout met gasten en schoonmakers in beeld",
    link: "https://github.com/DimiS0/Hotel-simulatie---groep-7-",
    kaartKlasse: "project-card1",
    imageKlasse: "project-image",
    descKlasse: "project-description",
    tag: "C"
},
{
     titel: "Recycling app",
    beschrijving: "an application for our trashcan that scans plastic with an API and opens it, if its correct",
    afbeelding: "image2.png",
    alt: "Een screenshot van een log-in scherm van een prullen bak project",
    link: "https://github.com/DimiS0/Coderen3",
    kaartKlasse: "project-card2",
    imageKlasse: "project-image2",
    descKlasse: "project-description2",
    tag: "Java"
}];

export default function Projectenpage() {

    const [filter, setFilter] = useState(null);
    const zichtbaar = filter? projecten.filter((project) => project.tag === filter): projecten;

    return (
<>
<main>
        <h1>My projects</h1>
        <p>A collection of projects that reflect my growth</p>
        
        <section className = "sorteerbuttons" id="sorteerbuttons"> 

        <button className="button" onClick={() => setFilter(null)}>Toon alles</button>
        <button className="button" onClick={() => setFilter("Java")}>Filter op Java</button>
        <button className="button" onClick={() => setFilter("C")}>Filter op C</button>

        </section>

        <section className = "project-card-grid" id="project-card-grid"> 
        {zichtbaar.map((project) => (
            <ProjectKaart key ={project.titel} project = {project} />
        ))}
        </section>
</main>
</>
    )
}
