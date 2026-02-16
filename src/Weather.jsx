import React from "react";
import "../src/App.css";
import { useState } from "react";

function Weather() {
  const [city, setcity] = useState("");
  const [user, setuser] = useState(null);

  const hadlerfun = (e) => {
    setcity(e.target.value);
  };

  const sumbit = (e) => {
    e.preventDefault();

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=bdedd2ddef5b71f1d9876631d925f8e9&units=metric`
    )
      .then((response) => response.json())
      .then((data) => setuser(data));
  };

  return (
    <div className="container">
      <h1>Weather Report</h1>

      <form onSubmit={sumbit}>
        <input
          type="text"
          name="city"
          value={city}
          onChange={hadlerfun}
          placeholder="Enter city name..."
        />
        <input type="submit" value="Get Temperature" />
      </form>

      {user && user.main && (
        <>
          <h2>City : {user.name}</h2>
          <h2>Temperature : {user.main.temp} °C</h2>
          <h2>Max Temperature : {user.main.temp_max} °C</h2>
          <h2>Min Temperature : {user.main.temp_min} °C</h2>
        </>
      )}
    </div>
  );
}

export default Weather;
