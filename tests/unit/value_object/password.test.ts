import {
    Password,
    WeakPasswordError,
} from "../../../src/patient/domain/value_object/password";

describe("Password unit tests", () => {
    test("Must create a valid Password", async () => {
        const password: Password = await Password.create("P@assword1234");
        expect(password.value).toBeDefined();
    });

    test.each([
        "password123",
        "PASSWORD123!",
        "Pass@word",
        "Pass1234",
        "Pw1!",
        "Pass word@123",
    ])("Must not create a weak Password", async (value) => {
        await expect(Password.create(value)).rejects.toThrow(WeakPasswordError);
    });
});
