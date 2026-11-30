import { NavLink } from "react-router"

export default function Navigatie (){
    return (
        <>
        <nav className="nav">
            <ul>
                <li><NavLink to = "/">Home</NavLink></li>
            </ul>
        </nav>
        </>
    )
}