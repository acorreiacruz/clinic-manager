class Email {
    constructor(private _value: string) {
        if (!/^[a-zA-z0-9._]+@[a-z0-9_.]+\.[a-z]{2,}$/.test(_value)) {
            throw new InvalidEmailError();
        }
    }
    get value(): string {
        return this._value;
    }
}

class InvalidEmailError extends Error {
    constructor() {
        super("Invalid email");
        this.name = "InvalidEmailError";
    }
}

export { Email, InvalidEmailError };
