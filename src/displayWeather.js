export {DisplayWeather};

class DisplayWeather {
    constructor() {
        this._errorDisplay = document.querySelector(".errorMsg");
        this._currentConditionsDisplay = document.querySelector(".currentConditions-content");
        this._nextDaysDisplay = document.querySelector(".nextDays-content");
    }

    showWeather(weather, temperatureUnits = "Farenheit") {
        this.clearError();
        this.clearCurrentConditions();
        this.clearNextDays();

        this.showCurrentConditions(weather, temperatureUnits);
        this.showNextDays(weather, temperatureUnits);        
    }

    async showCurrentConditions(weather, temperatureUnits = "Celsius") {
        // Initial Info

        const location = document.createElement("h1");
        location.className = "location";
        location.textContent = weather.address;

        const description = document.createElement("p");
        description.className = "description";
        description.textContent = weather.days[0].description;

        const currentTemp = document.createElement("p");
        currentTemp.className = "currentTemp";
        currentTemp.textContent = weather.getTemperature(weather.currentConditions.temp, temperatureUnits);

        const currentTempDiv = document.createElement("div");
        currentTempDiv.className = "currentTempDiv";
        const currentMaxMinTempDiv = document.createElement("div");
        currentMaxMinTempDiv.className = "currentMaxMinTempDiv";

        const currentFeelsLike = document.createElement("p");
        currentFeelsLike.className = "currentFeelsLike";
        currentFeelsLike.textContent = "Feels like: " + weather.getTemperature(weather.currentConditions.feelslike, temperatureUnits);

        currentTempDiv.appendChild(currentFeelsLike);

        const currentMaxTemp = document.createElement("p");
        currentMaxTemp.className = "currentMaxTemp";
        currentMaxTemp.textContent = "↑" + weather.getTemperature(weather.days[0].tempmax, temperatureUnits) + " / ";

        const currentMinTemp = document.createElement("p");
        currentMinTemp.className = "currentMinTemp";
        currentMinTemp.textContent = "↓" + weather.getTemperature(weather.days[0].tempmin, temperatureUnits);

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

            const icon = document.createElement("svg");
            icon.classList = "icon";
            icon.innerHTML = await this.getSvgIconInnerHtmlText(weather.days[((currentHour + (i * 3)) < 24) ? 0 : 1].hours[(currentHour + (i * 3)) % 24].icon);

            const temp = document.createElement("p");
            temp.classList = "temp";
            temp.textContent = weather.getTemperature(weather.days[((currentHour + (i * 3)) < 24) ? 0 : 1].hours[(currentHour + (i * 3)) % 24].temp, temperatureUnits);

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

        secondaryInfoDiv.appendChild(humidity);
        secondaryInfoDiv.appendChild(precipitation);
        secondaryInfoDiv.appendChild(wind);
        secondaryInfoDiv.appendChild(radiation);

        this._currentConditionsDisplay.appendChild(secondaryInfoDiv);
    }

    async showNextDays(weather, temperatureUnits = "Celsius") {
        const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        const monthsYear = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        for(let i = 0 ; i < 7 ; i++) {
            const dayInfoDiv = document.createElement("div");
            dayInfoDiv.className = "dayInfoDiv";

            let dayDateNumbers = new Date(weather.days[i].datetime);
            const dayMonth = monthsYear[dayDateNumbers.getMonth()], weekDay = weekDays[dayDateNumbers.getDay()]; 

            const dayDate = document.createElement("p");
            dayDate.className = "dayDate";
            dayDate.textContent = i === 0 ? ("Today") : (weekDay + ", " + dayMonth + " " + dayDateNumbers.getDate());

            const weatherIcon = document.createElement("svg");
            weatherIcon.className = "weatherIcon";
            weatherIcon.innerHTML = await this.getSvgIconInnerHtmlText(weather.days[i].icon);

            dayInfoDiv.appendChild(dayDate);
            dayInfoDiv.appendChild(weatherIcon);

            const dayConditionsDiv = document.createElement("div");
            dayConditionsDiv.className = "dayConditionsDiv";

            const dayConditions = document.createElement("p");
            dayConditions.className = "dayConditions";
            dayConditions.textContent = weather.days[i].conditions;

            const dayMaxMinTemp = document.createElement("p");
            dayMaxMinTemp.className = "dayMaxMinTemp";
            dayMaxMinTemp.textContent = weather.getTemperature(weather.days[i].tempmax, temperatureUnits) + " / " + weather.getTemperature(weather.days[i].tempmin, temperatureUnits);

            dayConditionsDiv.appendChild(dayConditions);
            dayConditionsDiv.appendChild(dayMaxMinTemp);

            dayInfoDiv.appendChild(dayConditionsDiv);

            this._nextDaysDisplay.appendChild(dayInfoDiv);
        }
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

    showError(error) {
        this.clearError();

        const message = document.createElement("p");
        message.className = "message";
        message.textContent = "Error: " + error.message + ". Intorduce another city";

        this._errorDisplay.appendChild(message);
    }

    clearError() {
        if(this._errorDisplay.children.length > 0) {
            this._errorDisplay.removeChild(this._errorDisplay.children[0]);
        }
    }

    async getSvgIconInnerHtmlText(iconDescription) {
        const svgModule = await import(`./img/weatherIcons/${iconDescription}.svg?raw`);
        const svgText = svgModule.default;

        return svgText;
    }
}