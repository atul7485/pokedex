
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => setPokemonList(data.results))
      .catch(() => setError("Failed to load Pokémon list"));
  }, []);

  const getPokemonDetails = async (name) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );

      const data = await res.json();

      setSelectedPokemon(data);
    } catch (err) {
      setError("Failed to fetch Pokémon details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Pokedex</h1>

      {error && <p>{error}</p>}

      <div className="pokemon-list">
        {pokemonList.map((pokemon) => (
          <button
            key={pokemon.name}
            onClick={() => getPokemonDetails(pokemon.name)}
          >
            {pokemon.name}
          </button>
        ))}
      </div>

      {loading && <h2>Loading...</h2>}

      {selectedPokemon && (
        <div className="card">
          <h2>
            {selectedPokemon.name} #{selectedPokemon.id}
          </h2>

          <img
            src={selectedPokemon.sprites.front_default}
            alt={selectedPokemon.name}
          />

          <h3>Types</h3>
          <ul>
            {selectedPokemon.types.map((t) => (
              <li key={t.type.name}>{t.type.name}</li>
            ))}
          </ul>

          <h3>Abilities</h3>
          <ul>
            {selectedPokemon.abilities.map((a) => (
              <li key={a.ability.name}>
                {a.ability.name}
              </li>
            ))}
          </ul>

          <h3>Stats</h3>
          <ul>
            {selectedPokemon.stats.map((s) => (
              <li key={s.stat.name}>
                {s.stat.name}: {s.base_stat}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
