import i18next, {type Resource} from "i18next";

export default class i18n {
    public static async createTranslator<L extends Resource>(resources: L) {
        const translator = i18next.createInstance();

        const locales = Object.keys(resources);

        await translator.init({
            resources,
            fallbackLng: locales[0],
            interpolation: {
                escapeValue: false,
            },
        });

        return {translator, locales}
    }
}