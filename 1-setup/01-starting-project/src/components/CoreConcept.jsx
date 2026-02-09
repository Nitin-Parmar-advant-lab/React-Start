// this props are object that has all the so called attributs with key value pair
// this all attributs converting to object done by react

// remamber key must be same where component declared and where used
// function CoreConcept(props) {
//   return (
//     <li>
//       <img src={props.image} alt={props.title} />
//       <h3>{props.title}</h3>
//       <p>{props.desc}</p>
//     </li>
//   );
// }

// another way to write above component, using object destructuring

export default function CoreConcept({ image, title, description }) {
  return (
    <li>
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  );
}
