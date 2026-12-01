import { NavLink } from "react-router"

export default function Navigatie (){
    return (
        <>
        <nav className="nav">
            <ul>
                <li><NavLink to = "/" end>Home</NavLink></li>
                <li><NavLink to ="/projecten">Projecten</NavLink></li>
            </ul>
        </nav>
        </>
    )
}