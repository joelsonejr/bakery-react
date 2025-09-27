import CardBackground from "../img/about.png";
import "../style.css";

const InfoCard = ({ cardTitle, background }) => {
  return (
    <div className="infoCard">
      <div
        className="cardHeader"
        style={{ backgroundImage: "url(" + background + ")" }}
      >
        <h2>{cardTitle}</h2>
      </div>
      <div className="cardDescription">
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi,
          obcaecati dicta, tempore laboriosam dolorem deserunt, molestiae magni
          excepturi impedit sit vero fugit dignissimos. Dolores tempora eos
          alias velit numquam maxime.
        </p>
      </div>
    </div>
  );
};

export default InfoCard;
