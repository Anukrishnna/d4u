import "./Footer.css";

import {

FaInstagram,
FaLinkedinIn,
FaBehance

} from "react-icons/fa";

function Footer() {

return (

<footer>

<div className="footer-top">

<div className="footer-about">

<h1>D4U</h1>

<p>

We build brands that sell.
Strategy, packaging and growth
for ambitious FMCG companies.

</p>

<div className="socials">

<a href="#">
<FaInstagram />
</a>

<a href="#">
<FaLinkedinIn />
</a>

<a href="#">
<FaBehance />
</a>

</div>

</div>

<div>

<h4>SERVICES</h4>

<ul>

<li>Branding</li>

<li>Packaging Design</li>

<li>Social Media</li>

<li>Rebranding</li>

</ul>

</div>

<div>

<h4>CONTACT</h4>

<ul>

<li>hello@d4ustudio.in</li>

<li>WhatsApp</li>

<li id="start">Start a Project →</li>

</ul>

</div>

</div>

<div className="footer-bottom">

<p>
©2026 D4U Studio . All rights Reserved
</p>

<div className="footer-links">

<button
onClick={() => scrollToSection("services")}
>
Services
</button>

<button
onClick={() => scrollToSection("process")}
>
Process
</button>

<button
onClick={() => scrollToSection("about")}
>
About
</button>

<button
onClick={() => scrollToSection("contact")}
>
Contact
</button>

</div>

</div>

</footer>

)

}

export default Footer;