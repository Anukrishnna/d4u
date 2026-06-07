import "./About.css";
import { stats } from "../data/data";

function About(){

return(

<section className="about" id="about">

<div className="section-tag">
ABOUT D4U
</div>

<h2>

BUILT FOR BRANDS THAT

<span>WANT TO GROW,</span>

NOT JUST LOOK GOOD.

</h2>

<div className="about-text">

<p>

We're not a design agency.
We're a brand growth studio.

Every visual decision is measured
against one question:

does this make our client more money?

</p>

<p>

Our work is anchored in FMCG market realities —
shelf psychology, retail buyer expectations,
and consumer attention economics.

Strategy first.
Design second.

</p>

</div>

<div className="stats-grid">

{
stats.map((item,index)=>(

<div className="stat-card" key={index}>

<h3>
{item.number}
</h3>

<p>
{item.title}
</p>

</div>

))
}

</div>

</section>

)

}

export default About;