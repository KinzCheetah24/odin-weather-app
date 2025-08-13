import {Weather} from "./weatherClass";
import {DisplayWeather} from "./displayWeather";
export {WeatherLogic}

class WeatherLogic {
    constructor() {
        this._weatherDisplay = new DisplayWeather();
        this._cityInput = document.getElementById("city");
        this._searchBtn = document.querySelector(".search-btn");
        this._celsiusBtn = document.querySelector(".celsius-btn");
        this._farenheitBtn = document.querySelector(".farenheit-btn");
        this._temperatureUnit = "Farenheit";

        this._farenheitBtn.style.color = "white";
        this._farenheitBtn.style.backgroundColor = "green";

        this._searchBtn.addEventListener("click", async () => {
            try {
                this._weather = await this.getWeather(this._cityInput.value);
                this._weatherDisplay.showWeather(this._weather, this._temperatureUnit);
            } catch (error) {
                this._weatherDisplay.showError(error);
            }
        });

        this._farenheitBtn.addEventListener("click", () => {
            this._farenheitBtn.style.color = "white";
            this._farenheitBtn.style.backgroundColor = "green";

            this._celsiusBtn.style.color = "black";
            this._celsiusBtn.style.backgroundColor = "lightgreen";

            this._temperatureUnit = "Farenheit";

            if (this._weather !== undefined) {
                this._weatherDisplay.showWeather(this._weather, this._temperatureUnit);
            }
        });

        this._celsiusBtn.addEventListener("click", () => {
            this._celsiusBtn.style.color = "white";
            this._celsiusBtn.style.backgroundColor = "green";

            this._farenheitBtn.style.color = "black";
            this._farenheitBtn.style.backgroundColor = "lightgreen";

            this._temperatureUnit = "Celsius";

            if (this._weather !== undefined) {
                this._weatherDisplay.showWeather(this._weather, this._temperatureUnit);
            }
        });
    }

    async getWeather(city) {
        let response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=S4HNRQ64E3F9F66ZRVUQWDJX8`, {mode : "cors"});
        
        if(response.status === 200) {
            return this.processWeatherInfo(await response.json());

        } else {
            throw new Error(response.status);
        }
    }

    processWeatherInfo(weatherJSON) {
        return new Weather(weatherJSON.address, weatherJSON.currentConditions, weatherJSON.days);
    }
}