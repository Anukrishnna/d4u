import "./Clients.css";
import clientsImage from "../assets/clients.png";


function Clients() {

  return (
    <section className="clients" id="clients">
      <div className="clients-heading">
        <div className="heading-line"></div>

        <div className="heading-box">
          TRUSTED CLIENTS
        </div>

        <div className="heading-line"></div>
      </div>

      <div className="clients-text">
        <h2>
          25+ TRUSTED CLIENTS
        </h2>
      </div>

      <p className="clients-sub">
        With 25+ successful projects delivered, Some of our clients :
      </p>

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