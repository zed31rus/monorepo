import nodemailer, { type SendMailOptions, type Transporter } from 'nodemailer';
import {injectable} from "tsyringe";
import { default as smtpOptions } from '@options/mail';

@injectable()
export default class MailManager {

	private transporter: Transporter;

	constructor(
		private readonly smtpOption: smtpOptions
	) {
		this.transporter = nodemailer.createTransport({
			host: this.smtpOption.host,
			port: this.smtpOption.port,
			secure: this.smtpOption.secure,
			auth: {
				user: this.smtpOption.user,
				pass: this.smtpOption.pass,
			},
		})
	}

	public async send(message: SendMailOptions) {
		return await this.transporter.sendMail(message);
	}

	public close() {
		this.transporter.close();
	}
}
