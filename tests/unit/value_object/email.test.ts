import { Email, InvalidEmailError } from "../../../src/patient/domain/value_object/email";

describe("Email unit tests", () => {
    test("Must create a valid Email", () => {
        const email = new Email("jhondoe@email.com");
        expect(email.value).toBeDefined();
    });

    test.each([
        "user@domain",
        "@domain.com",
        "user@.com",
        "user@domain.com..",
        "user#name@domain.com",
    ])("Must not create a Email with invalid value", (value) => {
        expect(() => new Email(value)).toThrow(InvalidEmailError);
    });
});
