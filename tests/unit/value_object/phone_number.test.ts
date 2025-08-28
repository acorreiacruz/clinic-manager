import {
    InvalidPhoneNumberError,
    PhoneNumber,
} from "../../../src/patient/domain/value_object/phone_number";

describe("PhoneNumber unit tests", () => {
    test("Must create a valid PhoneNumber", () => {
        const phoneNumber = new PhoneNumber("86911112222");
        expect(phoneNumber.value).toBeDefined();
    });

    test.each(["911112222", "8611112222", "8691111222"])(
        "Must not create a invalid PhoneNumber",
        (value) => {
            expect(() => new PhoneNumber(value)).toThrow(
                InvalidPhoneNumberError
            );
        }
    );
});
