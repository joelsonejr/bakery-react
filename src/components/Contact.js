import Facebook from "../img/facebook.png";
import Instagram from "../img/instagram.png";
import WhatsApp from "../img/whatsapp.png";
import Telephone from "../img/telephone.png";
import "../style.css";

const Contact = () => {
  return (
    <div className="contact">
      <ul>
        <li>
          <img src={Facebook} alt="" />
        </li>
        <li>
          <img src={Instagram} alt="" />
        </li>
        <li>
          <img src={WhatsApp} alt="" />
        </li>
        <li>
          <img src={Telephone} alt="" />
        </li>
      </ul>
    </div>
  );
};

export default Contact;
