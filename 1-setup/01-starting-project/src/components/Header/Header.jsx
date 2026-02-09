import reactImg from "../../assets/react-core-concepts.png";
import './Header.css'

const reactDescription = ["Fundamental", "core", "Decent"];

function genreatRandom(max) {
  return Math.floor(Math.random() * (max + 1));
}

export default function Header() {
  const decs = reactDescription[genreatRandom(2)];

  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {decs} React concepts you will need for almost any app you are going to
        build!
      </p>
    </header>
  );
}
