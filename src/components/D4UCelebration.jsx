import "./D4UCelebration.css";
import { PHONE_NUMBER } from "../utils/contactInfo";

function D4UCelebration() {

  const message =
    "Hi D4U Celebrations, I would like to know more about the Celebration package.";

  return (

    <section className="celebration" id="D4UCelebration">

      <h2>

        D4U CELEBRATIONS

      </h2>

     <div className="celebration-section">

  <p className="celebration-text">
    Capturing life's most important moments
  </p>

  <ul className="celebration-list">
  <li>• SAVE-THE-DATE</li>
  <li>• VIDEOGRAPHY</li>
  <li>• WEDDINGS</li>
  <li>• PHOTOGRAPHY</li>
  <li>• PRE-WEDDING SHOOTS</li>
  <li>• EVENTS</li>
</ul>

</div>

      <div className="celebration-buttons">

        <a
          href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noreferrer"
          className="celebration-btn"
        >

          Know Package →

        </a>

        <a
          href={`tel:${PHONE_NUMBER}`}
          className="call-btn"
        >

          Call Us

        </a>

      </div>

    </section>

  );

}

export default D4UCelebration;