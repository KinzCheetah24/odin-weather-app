export {Weather};

class Weather {
    constructor(address, currentConditions, days) {
        this._address = address;
        this._currentConditions = currentConditions;
        this._days = days;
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