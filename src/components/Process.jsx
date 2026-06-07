import "./Process.css";
import { processSteps } from "../data/data";

function Process(){

return(

<section className="process" id="process">

<div className="section-tag">
HOW WE WORK
</div>

<h2>

THE PROCESS THAT

<span>BUILDS PREMIUM.</span>

</h2>

<div className="process-grid">

{
processSteps.map((step,index)=>(

<div className="process-card" key={index}>

<div className="num">
{step.number}
</div>

<h3>
{step.title}
</h3>

<p>
{step.desc}
</p>

<div className="line"></div>

</div>

))
}

</div>

</section>

)

}

export default Process;