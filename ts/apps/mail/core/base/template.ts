import type {FunctionComponent} from "react";
import type {z} from "zod";

export class BaseTemplate<S extends z.ZodObject<z.ZodRawShape & { locale: z.ZodEnum }>> {
    readonly id: string;
    readonly subject: (locale: z.infer<S>["locale"]) => string;
    readonly schema: S;

    constructor(
        readonly component: FunctionComponent<z.infer<S>>,
        options: {
            id: string,
            subject: (locale: z.infer<S>["locale"]) => string,
            schema: S
        }
    ) {
        this.id = options.id;
        this.subject = options.subject;
        this.schema = options.schema;
    }
}