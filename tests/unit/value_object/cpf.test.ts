import { Cpf, InvalidCpfError } from "../../../src/patient/domain/value_object/cpf";

describe("Cpf unit tests", () => {
    test("Must create a valid Cpf", () => {
        const cpf = new Cpf("14977030001");
        expect(cpf.value).toBeDefined();
    });

    test.each([
        "237678740",
        "602.884.580-95",
        "851983.590-25",
        "40075207044123",
        "23767874012",
        "74686872086",
        "24101830099",
        "11111111111"
    ])("Must not create a Cpf with invalid digits or format", (value) => {
        expect(() => new Cpf(value)).toThrow(InvalidCpfError);
    });
});
