import dotenv from 'dotenv';
import {injectable} from "tsyringe";
import SharedOption from '@options/shared';

dotenv.config();

@injectable()
export default class SmtpOption {

    readonly host: string
    readonly port: number
    readonly user: string
    readonly pass: string
    readonly secure: boolean

    constructor(
        private readonly SharedOption: SharedOption
    ) {
        this.host = SharedOption.getEnv('SMTP__HOST')
        this.port = SharedOption.getNumberEnv('SMTP__PORT')
        this.user = SharedOption.getEnv('SMTP__USER')
        this.pass = SharedOption.getEnv('SMTP__PASS')
        this.secure = SharedOption.getBooleanEnv("SMTP__SECURE")
    }
}
