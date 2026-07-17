import { useState, useEffect } from 'react';
import PlanetCard from './PlanetCard';

function PlanetsSection() {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://anurella.github.io/json/planets.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch planets');
        return res.json();
      })
      .then((data) => {
        setPlanets(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading planet data...</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  return (
    <section id="frame-147" aria-label="gallery-heading">
      <h2 id="gallery-heading">Visualizing the Differences Between Planets</h2>
      <p>
        Each planet in our solar system has unique physical characteristics.
        Visual comparisons help highlight how vastly different terrestrial
        planets are from gas giants and ice giants.
      </p>

      <div className="gallery">
        {planets.map((planet) => (
          <PlanetCard key={planet.planet} planet={planet} />
        ))}
      </div>
    </section>
  );
}

export default PlanetsSection;