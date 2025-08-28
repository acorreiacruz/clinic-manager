import * as bcrypt from "bcrypt";

class Password {
    private static hashSaltRounds: number = 15;
    private static regex: RegExp =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[!?_@#$%&*()+{}<>:,;])[a-zA-Z\d!@#$%&*()+{}<>:;]{8,}$/;

    private constructor(private _value: string) {}

    static async create(value: string): Promise<Password> {
        console.log(`Value = ${value} | Test = ${Password.regex.test(value)}`);
        if (!Password.regex.test(value)) {
            throw new WeakPasswordError();
        }
        const salt = await bcrypt.genSalt(Password.hashSaltRounds);
        const hash = await bcrypt.hash(value, salt);
        return new Password(hash);
    }

    get value(): string {
        return this._value;
    }
}

class WeakPasswordError extends Error {
    constructor() {
        super(
            "The password is weak. It must be at least 8 characters long, including a lowercase letter, an uppercase letter, a number, and a special character (like !, ?, _, @, #, $, %, &, *, (, ), +, {, }, <, >, :, ;, or ,)."
        );
        this.name = "WeakPasswordError";
    }
}

export { Password, WeakPasswordError };
