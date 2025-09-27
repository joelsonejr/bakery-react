import "./App.css";
import Logo from "./components/Logo";
import InfoCard from "./components/InforCard";
import Footer from "./components/Footer";
import AboutBackground from "./img/about.png";
import BreadBackground from "./img/bread.jpg";
import CakeBackground from "./img/cakes.jpg";
import SnacksBackground from "./img/snacks.jpg";

function App() {
  return (
    <div className="App">
      <Logo />
      <InfoCard cardTitle={"Padaria"} background={AboutBackground} />
      <InfoCard cardTitle={"Pães"} background={BreadBackground} />
      <InfoCard cardTitle={"Confeitaria"} background={CakeBackground} />
      <InfoCard cardTitle={"Lanches"} background={SnacksBackground} />
      <Footer />
    </div>
  );
}

export default App;
