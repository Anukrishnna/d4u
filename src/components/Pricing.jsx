import "./Pricing.css";
import { useState } from "react";
import PricingModal from "./PricingModal";

function Pricing() {

const [showPricing,setShowPricing]=useState(false);

return(

<>

<section className="pricing" id="pricing">

<div className="section-tag">
PRICING
</div>

<h2>

FIND THE RIGHT 

<span> START</span>

</h2>

<p>

Whether you're launching, rebranding or
scaling, we have packages built for every
stage of growth.
Every project is customized based on
your goals, scope and requirements.

</p>

<button
className="primary-btn"
onClick={()=>setShowPricing(true)}
>

View Packages →

</button>

</section>

<PricingModal
show={showPricing}
close={()=>setShowPricing(false)}
/>

</>

)

}

export default Pricing;