
import "./Navbar.css";
import { useState } from "react";
import { scrollToSection } from "../utils/scrollToSection";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

function Navbar() {

const [showMenu,setShowMenu]=useState(false);

return(

<header className="navbar">

<div
className="logo"
onClick={()=>scrollToSection("home")}
>

<img src="/logo.png" alt="D4U"/>

</div>

<h1 className="brand-name">

D4U DESIGNS

</h1>

<div
className="menu-wrapper"
>

<button
className="menu-btn"
onClick={()=>setShowMenu(!showMenu)}
>

<HiOutlineMenuAlt3/>

</button>

<div className={`dropdown-menu ${showMenu ? "active" : ""}`}>

<button onClick={()=>scrollToSection("services")}>
Services
</button>

<button onClick={()=>scrollToSection("pricing")}>
Pricing
</button>

<button onClick={()=>scrollToSection("D4UCelebration")}>
D4U Celebrations
</button>

<button onClick={()=>scrollToSection("contact")}>
Contact us
</button>

</div>

</div>

</header>

);

}

export default Navbar;

