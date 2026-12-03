import { useEffect, useRef, useState } from "react";

export default function Dialoog({ project, onOpslaan, onClose }) {
  const dialog = useRef(null);
  const [fout, setFout] = useState("");
  const [form, setForm] = useState({ ...project, datum: project.datum.slice(0, 10) });

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  function verander(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault(); 
    setFout("");

    try {
      await onOpslaan(form);
      onClose();
    } catch {
      setFout("Opslaan mislukt. Controleer de velden en probeer opnieuw.");
    }
  }

  return (
    <dialog ref={dialog} onClose={onClose} className="bewerk-dialog">
      <button type="button" className="sluit-knop" onClick={onClose} aria-label="Sluiten">X</button>
      <h2>Project bewerken</h2>

      <form onSubmit={submit}>
        <label>Titel
          <input name="title" value={form.title} onChange={verander} required />
        </label>

        <label>Beschrijving
          <textarea name="beschrijving" value={form.beschrijving} onChange={verander} required />
        </label>

        <label>Afbeelding (pad)
          <input name="afbeedling" value={form.afbeedling} onChange={verander} required />
        </label>

        <label>Alt-tekst
          <input name="alt" value={form.alt} onChange={verander} required />
        </label>

        <label>Project-link
          <input name="projectLink" type="url" value={form.projectLink} onChange={verander} required />
        </label>

        <label>Tag
          <input name="tag" value={form.tag} onChange={verander} required />
        </label>

        <label>Datum
          <input name="datum" type="date" value={form.datum} onChange={verander} required />
        </label>

        {fout && <p role="alert" className="alert">{fout}</p>}

        <button type="submit">Opslaan</button>
        <button type="button" onClick={onClose}>Annuleren</button>
      </form>
    </dialog>
  );
}