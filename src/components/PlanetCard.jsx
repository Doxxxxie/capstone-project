function PlanetCard({ planet }) {
  return (
    <figure>
      <img src={planet.image} alt={planet.planet} loading="lazy" />
      <figcaption>
        <strong>{planet.planet}</strong>
        <br />
        Distance from Sun: {planet.distanceFromSun.toLocaleString()} million km
      </figcaption>
    </figure>
  );
}

export default PlanetCard;