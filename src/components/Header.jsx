import "./Header.css";
import { useState } from "react";
import { scrollToSection } from "../utils/scrollToSection";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

function Header() {

const [menuOpen,setMenuOpen]=useState(false);

return(

<header className="header">

<div className="header-top">

<img
src="/logo.png"
alt="D4U"
className="header-logo"
/>

<h1>

D4U DESIGNS

</h1>

<button
className="menu-btn"
onClick={()=>setMenuOpen(!menuOpen)}
>

<HiOutlineMenuAlt3/>

</button>

</div>

<div className="header-box">

<span>PACKAGING</span>

<span>BRANDING</span>

<span>SOCIAL MEDIA</span>

<span>GROWTH</span>

</div>

<button
className="audit-btn"
onClick={()=>scrollToSection("contact")}
>

Get Brand Audit →

</button>

<div className={`mobile-menu ${menuOpen ? "active" : ""}`}>

<button onClick={()=>scrollToSection("services")}>
Services
</button>

<button onClick={()=>scrollToSection("works")}>
Work
</button>

<button onClick={()=>scrollToSection("process")}>
Process
</button>

<button onClick={()=>scrollToSection("contact")}>
Contact
</button>

</div>

</header>

);

}

export default Header;