
import { useState } from 'react';

import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

export default function SearchBox({ update }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "7dd9254119e3883de915bd09891a9ff8"

    let getWheather = async (city) => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                min: jsonResponse.main.temp_min,
                max: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description
            };
            console.log(result);
            return result;
        } catch (error) {
            throw error;
        }
    }

    let handleChange = (e) => {
        setCity(e.target.value);
    }

    let handleSubmit = async (e) => {
        try {
            e.preventDefault();
            console.log("City Name: ", city);
            setCity("");
            let info = await getWheather(city);
            return update(info);

        } catch (error) {
            setError(true);
        }
    }

    return (
        <div> 
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
                <br /><br />
                <Button variant="contained" type="submit">Search</Button>
            </form>
            {error && <p style={{ color: 'red' }}>Please enter a valid city name</p>    }
        </div>
    )

}