import { Patient } from "../../../src/patient/domain/entity/patient";

describe("Patient entity unit tests", () => {
    test("Must create a valid Patient", async () => {
        const patient = await Patient.create(
            "John Doe",
            "1990-01-01",
            "14977030001",
            "jhondoe@email.com",
            "86911112222",
            "P@assword1234"
        );
        expect(patient).toBeInstanceOf(Patient);
    });
});
