import {injectable} from "tsyringe";
import { render as reactRender } from '@react-email/render';
import type {ReactNode} from "react";

@injectable()
export default class RenderManager {
    async render(node: ReactNode) {
        return await reactRender(node)
    }

    async renderToPlainText(node: ReactNode) {
        return await reactRender(node, {plainText: true})
    }
}
