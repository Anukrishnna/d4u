import "./Marquee.css";

function Marquee() {

  const items = [
    "PACKAGING THAT INCREASED SHELF APPEAL",
    "RESULTS-DRIVEN DESIGN — NOT DECORATION",
    "STRATEGY-FIRST CREATIVE PROCESS",
    "RETAIL-READY BRAND SYSTEMS",
    "WORKED WITH FMCG BRANDS ACROSS 8 CATEGORIES"
  ];

  return (

    <div className="marquee">

      <div className="track">

        {[...items, ...items].map((item, index) => (

          <span key={index}>
            {item}
          </span>

        ))}

      </div>

    </div>

  );

}

export default Marquee;