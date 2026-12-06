import { useState, useEffect, useRef } from "react";

export default function Nieuwprojectdialoog({onClose, projectMaken}){
    const dialog = useRef(null);
    const [nieuwProject, setNieuwProject] = useState({title: "", beschrijving: "", afbeedling: "", alt: "", projectLink: "", tag: "", datum: undefined});
    const [fout, setFout] = useState(null);

     useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
         }, []);

    async function submit(event) {
        event.preventDefault();
        setFout("");

        try{
            await projectMaken(nieuwProject);
            onClose();
        }
        catch(error){
            console.error("Fout bij aanmaken:", error);
            setFout("aanmaken mislukt. Controleer de velden en probeer opnieuw.");
        }
    }

    function verander(e){
        setNieuwProject({...nieuwProject, [e.target.name] :e.target.value})
    }
    
    return (
     <>
          <dialog ref ={dialog} onClose={onClose} className="projectMakenDialoog">
            <button>X</button>
            <h2>Nieuw project aanmaken</h2>

            <form onSubmit={submit} className="aanmaakProjectformulier">

        <label>Titel
        <input name="title" value={nieuwProject.title} onChange={verander} required />
        </label>

        <label>Beschrijving
        <input name="beschrijving" value={nieuwProject.beschrijving} onChange={verander} required />
        </label>

        <label>Afbeelding (pad)
        <input name="afbeedling" value={nieuwProject.afbeedling} onChange={verander} required />
        </label>

        <label>Alt tekst
          <input name="alt" value={nieuwProject.alt} onChange={verander} required />
        </label>

        <label>Project link
          <input name="projectLink" type="url" value={nieuwProject.projectLink} onChange={verander} required />
        </label>

        <label>Tag
          <input name="tag" value={nieuwProject.tag} onChange={verander} required />
        </label>

        <label>Datum
          <input name="datum" type="date" value={nieuwProject.datum} onChange={verander}/>
        </label>

            {fout && (<p className="alert">{fout}</p>)}

            <button type= "submit">project</button>
        </form>


    </dialog>
    </>
    );
}