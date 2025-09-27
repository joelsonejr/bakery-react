import "../style.css";

const LocationMap = () => {
  return (
    <iframe
      className="map"
      title="mapa da loja"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.9180050121317!2d-43.38025088448348!3d-22.916394985007003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9bd8f29fef493f%3A0x26ed954d687deec6!2sPra%C3%A7a%20Jauru%20-%20Taquara%2C%20Rio%20de%20Janeiro%20-%20RJ%2C%2022725-520!5e0!3m2!1spt-BR!2sbr!4v1614183223562!5m2!1spt-BR!2sbr"
      width="100%"
      height="100%"
      allowfullscreen=""
      loading="lazy"
    ></iframe>
  );
};

export default LocationMap;
