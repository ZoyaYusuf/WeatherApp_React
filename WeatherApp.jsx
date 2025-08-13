import { useState } from 'react';
import InfoBox from './InfoBox'
import SearchBox from './SearchBox'

export default function weatherApp() {
    let [weatherData, setWeatherData] = useState({
        city: "Mumbai",
        feelsLike: 31.5,
        humidity: 0,
        max: 30.5,
        min: 30.5,
        temp: 30.5,
        weather: "overcast clouds"
    });

    let updateInfo = (info) => {
        setWeatherData(info);
    }
  return (
    <>
      <h1>Weather Application</h1>
      <SearchBox update={updateInfo} />
      <InfoBox info={weatherData}/>
    </>
  );
}