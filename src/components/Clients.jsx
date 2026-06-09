import "./Clients.css";
import clientsImage from "../assets/clients.png";

function Clients() {

  return (

    <section className="clients" id="clients">

      <div className="section-label">
        OUR CLIENTS
      </div>

      <h2>
        MORE THAN 25+ 
        <span>TRUSTED CLIENTS.</span>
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