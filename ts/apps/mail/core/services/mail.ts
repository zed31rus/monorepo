import {injectable} from "tsyringe";
import MailManager from "../manager/mail.js";
import globalOptions from "@options/global";
import {render, toPlainText} from 'react-email';
import {template as emailVerification} from "../templates/auth/emailVerification/index.js";
import {template as emailVerified} from "../templates/auth/emailVerified/index.js";
import {template as passwordChanged} from "../templates/auth/passwordChanged/index.js";
import {template as passwordReset} from "../templates/auth/passwordReset/index.js";
import {template as welcome} from "../templates/auth/welcome/index.js";
import {createElement} from "react";

const templates = {
    emailVerification,
    emailVerified,
    passwordChanged,
    passwordReset,
    welcome,
};

type Templates = typeof templates;
export type TemplateId = keyof Templates;
export type TemplateProps<K extends TemplateId> = Parameters<Templates[K]["component"]>[0];

@injectable()
export default class MailService {

    constructor(
        private readonly mailManager: MailManager,
        private readonly globalOption: globalOptions,
    ) {
    }

    public async sendMail<K extends TemplateId>(to: string, service: string, id: K, props: TemplateProps<K>) {
        const template = templates[id];

        const html = await render(createElement(template.component, props));
        const text = toPlainText(html);

        return this.mailManager.send({
            from: `${service}@${this.globalOption.mainDomain}`,
            to,
            subject: template.subject(props.locale),
            html,
            text,
        });
    }
}