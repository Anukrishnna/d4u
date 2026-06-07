import "./Services.css";
import { services } from "../data/data";

function Services(){

return(

<section className="services" id="services">

<div className="services-top">

<div>

<div className="section-tag">

WHAT WE DO

</div>

<h2>

SERVICES THAT

<span>
MOVE PRODUCT.
</span>

</h2>

</div>

<p>

Every engagement starts with a business
problem. Design is how we solve it.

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

Not just design.
Built to increase sales.

</span>

</div>

))
}

</div>

</section>

)

}

export default Services;