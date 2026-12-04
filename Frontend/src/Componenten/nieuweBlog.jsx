import { useState, useEffect, useRef } from "react";

export default function NieuweBlog({ onClose, maakBlog}){
    const [blog, setBlog] = useState({title: "",beschrijving: "",datum: "", contentLink: ""});
    const [fout, setFout] = useState("");
    const dialog = useRef();

    useEffect(() => {
        if (!dialog.current.open) dialog.current.showModal();
    },[]);

    function verander(event){
        setBlog({...blog, [event.target.name]: event.target.value });
    }

    async function submit(event){
        event.preventDefault();
        setFout("");

        try {
       await maakBlog(blog);
        onClose();
        } catch (error) {
            setFout("blog aanmaken mislukt "+ error.message);
        }
    }

    return(
    <>
<dialog ref = {dialog} onClose={onClose}>
    <button type="button" className="sluit-knop" onClick={onClose} aria-label="Sluiten">X</button>
      <h2>blog aanmaken</h2>

      <form onSubmit={submit} className="aanmakenformulier">
        <label>Title
          <input name="title" value={blog.title} onChange={verander} required />
        </label>

        <label>Beschrijving
          <textarea name="beschrijving" value={blog.beschrijving} onChange={verander} required />
        </label>

        <label> Datum
          <input name="datum" type = "date"value={blog.datum} onChange={verander} required />
        </label>

        <label>Content Link
          <input name="contentLink" type="url" value={blog.contentLink} onChange={verander} required />
        </label>

        {fout && <p role="alert" className="alert">{fout}</p>}

        <button type="submit">aanmaken</button>
      </form>
    </dialog>
    </>
    );
}