class Cpf {
    constructor(private _value: string) {
        if (
            !Cpf.hasCorrectFormat(_value) ||
            !Cpf.hasValidDigits(_value) ||
            Cpf.isAllNumbersEquals(_value)
        ) {
            throw new InvalidCpfError();
        }
    }

    get value(): string {
        return this._value;
    }

    static isAllNumbersEquals(value: string): boolean {
        return [...value].find((digit) => digit != value[0]) === undefined;
    }

    static hasCorrectFormat(value: string): boolean {
        return /^\d{11}$/.test(value);
    }

    static hasValidDigits(value: string): boolean {
        const digits: number[] = [...value].map((value) => parseInt(value));
        const firstDigit = digits[9];
        const secondDigit = digits[10];
        const firstSum =
            digits
                .slice(0, 9)
                .reduce((sum, num, index) => sum + num * (10 - index), 0) % 11;
        const secondSum =
            digits
                .slice(0, 10)
                .reduce((sum, num, index) => sum + num * (11 - index), 0) % 11;
        const firstCheck = firstSum < 2 ? 0 : 11 - firstSum;
        const secondCheck = secondSum < 2 ? 0 : 11 - secondSum;
        return firstCheck == firstDigit && secondCheck == secondDigit;
    }
}

class InvalidCpfError extends Error {
    constructor() {
        super(
            "Invalid cpf value. It must have valid digits in format: NNNNNNNNNNN"
        );
        this.name = "InvalidCpfError";
    }
}

export { Cpf, InvalidCpfError };
