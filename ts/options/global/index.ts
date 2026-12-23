import dotenv from 'dotenv';
import {injectable} from "tsyringe";

dotenv.config();

@injectable()
export default class GlobalOption {

	readonly mainDomain: string

	constructor() {
		this.mainDomain = this.getEnv('GLOBAL__MAIN_DOMAIN')
	}

	private getEnv(key: string) {
		const value = process.env[key];
		if (!value) {
			process.exit(1);
		}
		return value;
	}
}
