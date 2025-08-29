import { Email } from "../value_object/email";
import { PhoneNumber } from "../value_object/phone_number";
import { Password } from "../value_object/password";
import { Cpf } from "../value_object/cpf";

type PatientStatus = "active" | "inactive" | "blocked";

class Patient {
    constructor(
        private _patientId: string,
        private _fullName: string,
        private _birthdate: Date,
        private _cpf: Cpf,
        private _email: Email,
        private _phoneNumber: PhoneNumber,
        private _password: Password,
        private _status: PatientStatus
    ) {}

    get patientId(): string {
        return this._patientId;
    }

    get fullName(): string {
        return this._fullName;
    }

    get birthdate(): Date {
        return this._birthdate;
    }

    get email(): string {
        return this._email.value;
    }

    get phoneNumber(): string {
        return this._phoneNumber.value;
    }

    get password(): string {
        return this._password.value;
    }

    get status(): PatientStatus {
        return this._status;
    }

    get cpf(): string {
        return this._cpf.value;
    }

    activate() {
        this._status = "active";
    }

    block() {
        if (this._status !== "active") {
            throw new Error("Only active patients can be blocked");
         }
        this._status = "blocked";
    }

    unblock() {
        if (this._status !== "blocked") {
            throw new Error("Only blocked patients can be unblocked");
        }
        this._status = "active";
    }

    deactivate() {
        if (this._status !== "active") {
            throw new Error("Only active patients can be deactivated");
        }
        this._status = "inactive";
    }

    static async create(
        fullName: string,
        birthdate: string,
        cpf: string,
        email: string,
        phoneNumber: string,
        password: string
    ): Promise<Patient> {
        return new Patient(
            crypto.randomUUID(),
            fullName,
            new Date(birthdate),
            new Cpf(cpf),
            new Email(email),
            new PhoneNumber(phoneNumber),
            await Password.create(password),
            "inactive"
        );
    }
}

export { Patient };
export type { PatientStatus };
