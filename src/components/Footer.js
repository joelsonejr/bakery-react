import Contact from "./Contact";
import LocationMap from "./LocationMap";

const Footer = () => {
  return (
    <>
      <div className="storeLocation">
        <div className="locationTitle">
          <h3>Nosso endereço</h3>
        </div>
        <div className="locationAddress">
          <LocationMap />
          <span>
            Estrada do Tindiba Taquara - Rio de Janeiro. Próximo à Praça Jauru.
          </span>
        </div>
      </div>
      <Contact />
    </>
  );
};

export default Footer;
