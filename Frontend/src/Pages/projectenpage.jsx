import { useState, useEffect } from 'react'
import ProjectKaart from "../Componenten/projectkaart"
import NieuwProject from "../Componenten/nieuwProject"
import "../Pages/style2.css"
import { haalProjectenOp, wijzigProject, verwijderProject, maakNieuwProject} from "../api/client.js"
import { useAuth } from '../me/Authcontext.jsx';


export default function Projectenpage() {

    const [projecten, setprojecten] = useState([]);
    const [open, setOpen] = useState(false);
    const [filter, setFilter] = useState(null);
    const [laden, setLaden] = useState(true);
    const [fout, setFout] = useState(false);
    const zichtbaar = filter? projecten.filter((project) => (project.tag || "").toLocaleLowerCase() ===filter.toLocaleLowerCase()): projecten;
    const {isAdmin} = useAuth();

    useEffect(() => {
        const controller = new AbortController();
        haalProjectenOp(controller.signal).then(setprojecten).catch((error) => { if (error.name !== "AbortError") setFout(true); 
    }).finally(() => setLaden(false));;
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

async function maakProject(project) {
  const nieuw = await maakNieuwProject(project); 

  setprojecten((huidig) => [...huidig, nieuw]);
}

function toonProjecten() {
  if (laden) {
    return <p>Projecten laden...</p>;
  }

  if (fout) {
    return <p className='Alert'>Er ging iets mis bij het ophalen van de projecten.</p>;
  }

  if (zichtbaar.length === 0) {
    return <p>Er zijn geen projecten.</p>;
  }

  return zichtbaar.map((project) => (
    <ProjectKaart
      key={project.id}
      project={project}
      onOpslaan={opslaan}
      onVerwijder={verwijder}
    />
  ));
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
        
        {isAdmin ? (<button className="AdminButton" onClick={() => { setOpen(!open)}}>Nieuw project</button>) : null}

        {open && (<NieuwProject projectMaken= {maakProject} onClose= {() => setOpen(false) }/>)}

        </section>

        <section className="project-card-grid" id="project-card-grid">
        {toonProjecten()}
        </section>
</main>
</>
    )
}
