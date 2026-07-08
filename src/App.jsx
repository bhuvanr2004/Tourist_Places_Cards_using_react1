import React from "react";
import "./App.css";
import Data from "./Data/Data";

function App() {
  return (
    <div className="container">
      <h1 className="heading"> World Famous Places</h1>

      <div className="cards">
        {Data.map((place) => (
          
          <div className="card" key={place.id}>
            <img src={place.image} alt={place.placeName} />

            <div className="card-content">
              <h2>{place.placeName}</h2>

              <p className="description">
                {place.description}
              </p>

              <p className="country">
                <strong>Country:</strong> {place.country}
              </p>

              <button>Explore More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;