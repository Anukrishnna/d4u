import "./Clients.css";
import clientsImage from "../assets/clients.png";

function Clients() {

  return (

    <section className="clients" id="clients">

      <div className="section-label">
        TRUSTED BY
      </div>

      <h2>
        BRANDS WE'VE
        <span>WORKED WITH.</span>
      </h2>

      <div className="clients-image">

        <img
          src={clientsImage}
          alt="Clients"
          loading="lazy"
        />

      </div>

    </section>

  );

}

export default Clients;