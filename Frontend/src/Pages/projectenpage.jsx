import { useState, useEffect } from 'react'
import ProjectKaart from "../Componenten/projectkaart"
import "../Pages/style2.css"
import { haalProjectenOp, wijzigProject, verwijderProject } from "../api/client.js"
import { useAuth } from '../me/Authcontext.jsx';


export default function Projectenpage() {

    const [projecten, setprojecten] = useState([]);
    const [filter, setFilter] = useState(null);
    const [fout, setFout] = useState(false);
    const zichtbaar = filter? projecten.filter((project) => project.tag === filter): projecten;
    const {isAdmin} = useAuth();

    useEffect(() => {
        const controller = new AbortController();
        haalProjectenOp(controller.signal).then(setprojecten).catch((error) => { if (error.name !== "AbortError") setFout(true); 
    });
    return () => controller.abort();
},[]);

async function opslaan(project) {
    await wijzigProject(project.id, project); 
    setprojecten((huidig) => huidig.map((p) => (p.id === project.id ? project : p)));
}

async function verwijder(id) {
    await verwijderProject(id); 
    setprojecten((huidig) => huidig.filter((p) => p.id !== id));
}

    return (
<>
<main>
        <h1>My projects</h1>
        <p>A collection of projects that reflect my growth</p>
        
        <section className = "sorteerbuttons" id="sorteerbuttons"> 

        <button className="button" onClick={() => setFilter(null)}>Toon alles</button>
        <button className="button" onClick={() => setFilter("Java")}>Filter op Java</button>
        <button className="button" onClick={() => setFilter("C")}>Filter op C</button>
        
        {isAdmin ? (<button className="AdminButton" onClick={() => {}}>Nieuw project</button>) : null}

        </section>

        <section className="project-card-grid" id="project-card-grid">
        {zichtbaar.map((project) => (<ProjectKaart key={project.id} project={project} onOpslaan={opslaan} onVerwijder={verwijder} />
             ))}
        </section>
</main>
</>
    )
}
