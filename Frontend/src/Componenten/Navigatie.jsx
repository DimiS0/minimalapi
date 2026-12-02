import { useState, useEffect } from "react";
import { NavLink } from "react-router"
import LoginPopup from "./LogIn"
import "../Pages/navigatie.css"
import "../Pages/style.css"
import { registreer, logIn, logUit, haalMeOp } from "../api/client.js";

export default function Navigatie() {
    const [ingelogd, setIngelogd] = useState(false);

    function laadMe() {
        haalMeOp()
            .then((me) => setIngelogd(me.isAuthenticated))
            .catch(() => setIngelogd(false));
    }

    useEffect(() => { laadMe(); }, []); 

    async function uitloggen() {
        await logUit();
        setIngelogd(false);
    }

    return (
        <nav className="nav">
            <ul>
                <li><NavLink to="/" end>Home</NavLink></li>
                <li><NavLink to="/projecten">Projecten</NavLink></li>
                <li><NavLink to="/blogs">Blogs</NavLink></li>

                <li className="login-wrapper">
                    {ingelogd ? (
                        <button onClick={uitloggen}>Uitloggen</button>
                    ) : (
                        <>
                            <LoginPopup knop="Registreren" actie={registreer} onSucces={laadMe} />
                            <LoginPopup knop="Inloggen" actie={logIn} onSucces={laadMe} />
                        </>
                    )}
                </li>
            </ul>
        </nav>
    )
}