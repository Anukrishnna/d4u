import "./PricingModal.css";

const packages=[

{
name:"Brand Identity and Design",
price:"₹12,000",
desc:"Logo Design • Identity System • Guidelines"
},

{
name:"Complete Branding package",
price:"₹35,000",
desc:"Brand Strategy • Identity • Packaging"
},

{
name:"Social Media Management",
price:"₹13,000/month",
desc:"Content • Creatives • Management"
},

{
name:"Marketing & Content Package",
price:"₹20,000/month",
desc:"Ads • Content • Growth"
},

{
name:"Branding + Marketing Launch",
price:"₹40,000",
desc:"Complete launch system"
},

{
name:"Complete Brand Growth Solution",
price:"₹85,000",
desc:"End-to-end branding and growth"
}

];

function PricingModal({show,close}){

if(!show) return null;

return(

<div className="pricing-modal-overlay">

<div className="pricing-modal">

<button
className="close-btn"
onClick={close}
>
×
</button>

<h2>

PACKAGES

<span>STARTING PRICES</span>

</h2>

<div className="package-grid">

{

packages.map((item,index)=>(

<div
className="package-card"
key={index}
>

<h3>
{item.name}
</h3>

<div className="price">

Starting from {item.price}

</div>

<p>
{item.desc}
</p>

<a

className="package-btn"

href={`https://wa.me/918848470350?text=Hi D4U,%20I%20am%20interested%20in%20your%20${item.name}%20package.`}

target="_blank"

rel="noreferrer"

>

Discuss on WhatsApp →

</a>

</div>

))

}

</div>

</div>

</div>

)

}

export default PricingModal;