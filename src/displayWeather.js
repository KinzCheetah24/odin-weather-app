export {DisplayWeather};

class DisplayWeather {
    constructor() {
        this._currentConditionsDisplay = document.querySelector(".currentConditions-content");
        this._nextDaysDisplay = document.querySelector(".nextDays-content");
    }

    showWeather(weather, temperatureUnits = "Celsius") {
        this.clearCurrentConditions();
        this.clearNextDays();

        this.showCurrentConditions(weather);
        this.showNextDays(weather);        
    }

    showCurrentConditions(weather, temperatureUnits = "Celsius") {
        // Initial Info

        const location = document.createElement("h1");
        location.className = "location";
        location.textContent = weather.address;

        const description = document.createElement("p");
        description.className = "description";
        description.textContent = weather.description;

        const currentTemp = document.createElement("p");
        currentTemp.className = "currentTemp";
        currentTemp.textContent = weather.currentConditions.temp;

        const currentTempDiv = document.createElement("div");
        currentTempDiv.className = "currentTempDiv";
        const currentMaxMinTempDiv = document.createElement("div");
        currentMaxMinTempDiv.className = "currentMaxMinTempDiv";

        const currentFeelsLike = document.createElement("p");
        currentFeelsLike.className = "currentFeelsLike";
        currentFeelsLike.textContent = "Feels like: " + weather.currentConditions.feelslike;

        currentTempDiv.appendChild(currentFeelsLike);

        const currentMaxTemp = document.createElement("p");
        currentMaxTemp.className = "currentMaxTemp";
        currentMaxTemp.textContent = weather.days[0].tempmax;

        const currentMinTemp = document.createElement("p");
        currentMinTemp.className = "currentMinTemp";
        currentMinTemp.textContent = weather.days[0].tempmin;

        currentMaxMinTempDiv.appendChild(currentMaxTemp);
        currentMaxMinTempDiv.appendChild(currentMinTemp);

        currentTempDiv.appendChild(currentMaxMinTempDiv);

        this._currentConditionsDisplay.appendChild(location);
        this._currentConditionsDisplay.appendChild(description);
        this._currentConditionsDisplay.appendChild(currentTemp);
        this._currentConditionsDisplay.appendChild(currentTempDiv);

        // Today's Overview Content

        const overview = document.createElement("div");
        overview.classList = "overview";

        const overviewTitle = document.createElement("p");
        overviewTitle.classList = "overviewTitle";
        overviewTitle.textContent = "Today's Overview";

        overview.appendChild(overviewTitle);

        const hoursOverview = document.createElement("div");
        hoursOverview.classList = "hoursOverview";

        for(let i = 0, currentHour =  parseInt(weather.currentConditions.datetime.slice(0, 2)) ; i < 6 ; i++) {
            const hourDiv = document.createElement("div");
            hourDiv.className = "hourDiv"; 

            const hour = document.createElement("p");
            hour.classList = "hour";
            hour.textContent = weather.days[((currentHour + (i * 3)) < 24) ? 0 : 1].hours[(currentHour + (i * 3)) % 24].datetime.slice(0, 2);

            const icon = document.createElement("p");
            icon.classList = "icon";
            icon.textContent = weather.days[((currentHour + (i * 3)) < 24) ? 0 : 1].hours[(currentHour + (i * 3)) % 24].icon;

            const temp = document.createElement("p");
            temp.classList = "temp";
            temp.textContent = weather.days[((currentHour + (i * 3)) < 24) ? 0 : 1].hours[(currentHour + (i * 3)) % 24].temp;

            hourDiv.appendChild(hour);
            hourDiv.appendChild(icon);
            hourDiv.appendChild(temp);

            hoursOverview.appendChild(hourDiv);
        }

        overview.appendChild(hoursOverview);
        this._currentConditionsDisplay.appendChild(overview);

        // Secondary Info
        const secondaryInfoDiv = document.createElement("div");
        secondaryInfoDiv.className = "secondaryInfoDiv";

        const humidityAndPrecipitationDiv = document.createElement("div");
        secondaryInfoDiv.className = "humidityAndPrecipitationDiv";
        
        const windAndRadiationDiv = document.createElement("div");
        secondaryInfoDiv.className = "windAndRadiationDiv";

        const humidity = document.createElement("p");
        humidity.className = "humidity";
        humidity.textContent = "Humidity: " + weather.currentConditions.humidity + " %";

        const precipitation = document.createElement("p");
        precipitation.className = "precipitation";
        precipitation.textContent = "Precipitation: " + weather.currentConditions.precipprob + " %";

        const wind = document.createElement("p");
        wind.className = "wind";
        wind.textContent = "Wind Speed: " + weather.currentConditions.windspeed + " mph";

        const radiation = document.createElement("p");
        radiation.className = "radiation";
        radiation.textContent = "UV Index: " + weather.currentConditions.uvindex;

        humidityAndPrecipitationDiv.appendChild(humidity);
        humidityAndPrecipitationDiv.appendChild(precipitation);

        windAndRadiationDiv.appendChild(wind);
        windAndRadiationDiv.appendChild(radiation);

        secondaryInfoDiv.appendChild(humidityAndPrecipitationDiv);
        secondaryInfoDiv.appendChild(windAndRadiationDiv);

        this._currentConditionsDisplay.appendChild(secondaryInfoDiv);
    }

    showNextDays(weather, temperatureUnits = "Celsius") {

    }

    clearCurrentConditions() {
        while(this._currentConditionsDisplay.children.length > 0) {
            this._currentConditionsDisplay.removeChild(this._currentConditionsDisplay.children[0]);
        }
    }

    clearNextDays() {
        while(this._nextDaysDisplay.children.length > 0) {
            this._nextDaysDisplay.removeChild(this._nextDaysDisplay.children[0]);
        }
    }
}