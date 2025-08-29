import { Patient } from "../../../src/patient/domain/entity/patient";

describe("Patient entity unit tests", () => {
    var patient: Patient;

    beforeEach(async () => {
        patient = await Patient.create(
            "John Doe",
            "1990-01-01",
            "14977030001",
            "jhondoe@email.com",
            "86911112222",
            "P@assword1234"
        );
    });

    test("Must create a valid Patient", async () => {
        expect(patient).toBeInstanceOf(Patient);
    });

    test("Must block a patient", async () => {
        patient.activate();
        patient.block();
        expect(patient.status).toBe("blocked");
    });

    test("Must not block a patient that is not active", async () => {
        expect(() => patient.block()).toThrowError(
            "Only active patients can be blocked"
        );
    });

    test("Must unblock a patient", async () => {
        patient.activate();
        patient.block();
        patient.unblock();
        expect(patient.status).toBe("active");
    });

    test("Must not unblock a patient that is not blocked", async () => {
        expect(() => patient.unblock()).toThrowError(
            "Only blocked patients can be unblocked"
        );
    });

    test("Must deactivate a patient", async () => {
        patient.activate();
        patient.deactivate();
        expect(patient.status).toBe("inactive");
    });

    test("Must not deactivate a patient that is not inactive", async () => {
        expect(() => patient.deactivate()).toThrowError(
            "Only active patients can be deactivated"
        );
    });
});
