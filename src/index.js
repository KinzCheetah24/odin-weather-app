import "./style.css";
import {Weather} from "./weatherClass";
import {DisplayWeather} from "./displayWeather";

const display = new DisplayWeather();
const weather = await getWeather("Madrid");
// console.log(weather);
display.showWeather(weather);

// console.log(parseInt(weather.days[0].hours[0].datetime.slice(0, 2)));

// let dayDateNumbers = new Date(weather.days[0].datetime);
// console.log(dayDateNumbers.getDate());

async function getWeather(city) {
    let response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=S4HNRQ64E3F9F66ZRVUQWDJX8`, {mode : "cors"});
    
    if(response.status === 200) {
        return processWeatherInfo(await response.json());

    } else {
        // throw new Error(response.status);
        console.log("Error: " + response.status);
    }
}

function processWeatherInfo(weatherJSON) {
    return new Weather(weatherJSON.address, weatherJSON.currentConditions, weatherJSON.days);
}