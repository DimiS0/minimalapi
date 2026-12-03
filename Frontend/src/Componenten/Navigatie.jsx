import { NavLink } from "react-router"
import LoginPopup from "./LogIn"
import "../Pages/navigatie.css"
import "../Pages/style.css"
import { registreer, logIn, logUit } from "../api/client.js";
import { useAuth } from "../me/Authcontext.jsx";

export default function Navigatie() {
    const {ingelogd, setIngelogd} = useAuth();
    const {setAdmin} = useAuth();
    const {verversAuth} = useAuth();

    async function uitloggen() {
        await logUit();
        setIngelogd(false);
        setAdmin(false);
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
                            <LoginPopup knop="Registreren" actie={registreer} onSucces={verversAuth} />
                            <LoginPopup knop="Inloggen" actie={logIn} onSucces={verversAuth} />
                        </>
                    )}
                </li>
            </ul>
        </nav>
    )
}