class PhoneNumber {
    constructor(private _value: string) {
        if (!/^[\d]{2}9[\d]{8}$/.test(_value))
            throw new InvalidPhoneNumberError();
    }

    get value(): string {
        return this._value;
    }
}

class InvalidPhoneNumberError extends Error {
    constructor() {
        super("Invalid phone number value. It must be in formmat: DD9DDDDDDDD");
        this.name = "InvalidPhoneNumberError";
    }
}

export { PhoneNumber, InvalidPhoneNumberError };
