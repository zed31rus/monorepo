import {injectable} from "tsyringe";
import type MailManager from "../manager/mail.js";
import type RenderManager from "../manager/render.js";
import { default as globalOptions } from '@options/global';

@injectable()
export default class mailService {

	constructor(private readonly mailManager: MailManager, private readonly RenderManager: RenderManager, private readonly globalOption: globalOptions) {
	}
	public async sendMail(to: string, service: string, template: string) {

		const serviceMail = service + "@" + this.globalOption.mainDomain

	}
}
