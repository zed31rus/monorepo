import dotenv from 'dotenv';
import {injectable} from "tsyringe";

dotenv.config();

@injectable()
export default class SharedOption {

    public getEnv(key: string) {
        const value = process.env[key];
        if (!value) {
            process.exit(1);
        }
        return value;
    }

    public getNumberEnv(key: string) {
        const value = this.getEnv(key);
        const numberValue = Number(value);

        if (!Number.isFinite(numberValue)) {
            process.exit(1);
        }
        return numberValue;
    }

    public getBooleanEnv(key: string) {
        const value = this.getEnv(key).toLowerCase();

        if (value !== 'true' && value !== 'false') {
            process.exit(1);
        }

        return value === 'true';
    }
}
