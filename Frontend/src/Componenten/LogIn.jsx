import { useState } from "react";


export default function LoginPopup({ knop, actie, onSucces }) {
  const [open, setOpen] = useState(false); // formulier open of dicht
  const [email, setEmail] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");
  const [fout, setFout] = useState("");

  async function verstuur(event) {

    event.preventDefault(); 
    setFout("");

    try {
     // registreer of logIn
      await actie(email, wachtwoord); 
      setOpen(false);
      onSucces();
    } catch(fout) {
      setFout(fout.message);
    }
  }

  return (
    <span className="login-wrapper">
      <button onClick={() => setOpen(!open)}>{knop}</button>

      {open && (
        <form className="login-popup" onSubmit={verstuur}>
          <label htmlFor={`email-${knop}`}>E-mail</label>
          <input id={`email-${knop}`} type="email" placeholder="E-mail" value={email}
            onChange={(event) => setEmail(event.target.value)} required />

          <label htmlFor={`wachtwoord-${knop}`}>Wachtwoord</label>
          <input id={`wachtwoord-${knop}`} type="password" placeholder="Wachtwoord" value={wachtwoord}
            onChange={(event) => setWachtwoord(event.target.value)} minLength={8} required />

          {fout && <p role="alert" className="Alert">{fout}</p>}

          <button type="submit">{knop}</button>
        </form>
      )}
    </span>
  );
}