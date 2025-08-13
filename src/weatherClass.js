export {Weather};

class Weather {
    constructor(address, currentConditions, days) {
        this._address = address;
        this._currentConditions = currentConditions;
        this._days = days;
    }

    getTemperature(temp, unit) {
        if(unit === "Farenheit") {
            return temp + " Fº";
        } else {
            return Math.floor(((temp - 32) * 5 / 9)) + " Cº";
        }
    }

    get address() {
        return this._address;
    }

    get currentConditions() {
        return this._currentConditions;
    }

    get days() {
        return this._days;
    }
}