
import "./Services.css";
import { services } from "../data/data";

function Services() {

return (

<section className="services" id="services">

<div className="services-top">

<div>

<div className="section-tag">

WHAT WE DO

</div>

<h2>

SERVICES THAT

<span>
DRIVE GROWTH.
</span>

</h2>

</div>

<p>

Every project starts with a business challenge.
Strategy and design are the tools we use to
build brands that attract, convert and grow.

</p>

</div>

<div className="service-grid">

{

services.map((item,index)=>(

<div className="service-card" key={index}>

<div className="circle"></div>

<h3>

{item.title}

</h3>

<p>

{item.desc}

</p>

<span>

{item.tag}

</span>

</div>

))

}

</div>

</section>

);

}

export default Services;

