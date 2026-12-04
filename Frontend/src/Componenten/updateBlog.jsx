import { useState, useEffect, useRef } from "react";

export default function UpdateBlog ({blog , onUpdate , onClose}){
    const dialog = useRef(null);
    const [nieuwBlog, setNieuweBlog] =useState(blog);
    const [fout, setFout] = useState("");

    useEffect (() => {
        if (!dialog.current.open) { dialog.current.showModal();}
    },[]);

    function verander(event){
        setNieuweBlog({...nieuwBlog, [event.target.name]: event.target.value})
    }
    async function submit(event){
        event.preventDefault();
       setFout("")
       try{
        await onUpdate(nieuwBlog);
        onClose();
        
       } 
       catch(error){setFout("blog opslaan mislukt");
        }
    }


    return (<>
    <dialog ref = {dialog} onClose={onClose}>
    <button type="button" className="sluit-knop" onClick={onClose} aria-label="Sluiten">X</button>
      <h2>blog updaten</h2>

      <form onSubmit={submit} className="aanmakenformulier">
        <label>Title
          <input name="title" value={nieuwBlog.title} onChange={verander} required />
        </label>

        <label>Beschrijving
          <textarea name="beschrijving" value={nieuwBlog.beschrijving} onChange={verander} required />
        </label>

        <label> Datum
          <input name="datum" type = "date"value={nieuwBlog.datum} onChange={verander} required />
        </label>

        <label>Content Link
          <input name="contentLink" type="url" value={nieuwBlog.contentLink} onChange={verander} required />
        </label>

        {fout && <p role="alert" className="alert">{fout}</p>}

        <button type="submit">Opslaan</button>
      </form>
    </dialog>
    </>);
}