import {z} from "zod";
import {Body, Button, Container, Head, Hr, Html, Preview, Section, Tailwind, Text,} from "react-email";
import {BaseTemplate} from "../../../base/template.js";
import en from "./locales/en.json" with {type: "json"};
import ru from "./locales/ru.json" with {type: "json"};
import i18next from "i18next";

const id = 'emailVerification';

const resources = {
    ru,
    en
} as const;

const locales = Object.keys(resources) as [keyof typeof resources, ...(keyof typeof resources)[]];

const translator = i18next.createInstance();

await translator.init({
    resources,
    fallbackLng: locales[0],
    interpolation: {
        escapeValue: false,
    },
});

const schema = z.object({
    mainDomain: z.string(),
    name: z.string(),
    url: z.httpUrl(),
    expiresInHours: z.number().int().positive(),
    author: z.string(),
    locale: z.enum(locales)
});

const subject = (locale: keyof typeof resources) => {
    const t = translator.getFixedT(locale, id);
    return t("subject")
}

const component = ({
                       mainDomain,
                       name,
                       url,
                       expiresInHours,
                       author,
                       locale
                   }: z.infer<typeof schema>) => {

    const t = translator.getFixedT(locale, id);

    return (<Html lang={locale}>
            <Head/>
            <Preview>{t('preview')}</Preview>
            <Tailwind>
                <Body className="m-0 bg-neutral-100 py-10 font-sans">
                    <Container className="mx-auto max-w-[520px] rounded-2xl bg-white px-10 py-8">
                        <Section>
                            <Text className="m-0 text-[32px] font-extrabold leading-none tracking-tight text-black">
                                {mainDomain}
                            </Text>
                        </Section>

                        <Hr className="my-6 border-neutral-300"/>

                        <Section>
                            <Text className="m-0 mb-2 text-2xl font-bold text-black">
                                {t('greeting', {name})}
                            </Text>
                            <Text className="m-0 mb-6 text-base leading-6 text-neutral-600">
                                {t('intro', {count: expiresInHours})}
                            </Text>
                            <Button
                                href={url}
                                className="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white no-underline"
                            >
                                {t('button')}
                            </Button>
                            <Text className="m-0 mt-6 text-[13px] leading-5 text-neutral-500">
                                {t('buttonFallback')}
                            </Text>
                            <Text className="m-0 mt-1 break-all text-[13px] leading-5 text-neutral-500">
                                {url}
                            </Text>
                            <Text className="m-0 mt-6 text-[13px] leading-5 text-neutral-500">
                                {t('notYou')}
                            </Text>
                        </Section>

                        <Hr className="my-6 border-neutral-300"/>

                        <Section>
                            <Text className="m-0 text-[13px] leading-5 text-neutral-500">
                                {author}
                            </Text>
                            <Text className="m-0 mt-1 text-[13px] leading-5 text-neutral-500">
                                {t('copyright', {year: new Date().getFullYear(), mainDomain})}
                            </Text>
                        </Section>
                    </Container>
                </Body>
            </Tailwind>
        </Html>
    )
};

component.PreviewProps = {
    mainDomain: "zed31rus.ru",
    name: "zed31rus",
    url: "https://auth.zed31rus.ru/",
    expiresInHours: 24,
    author: "zed31rus",
    locale: "ru",
} satisfies z.infer<typeof schema>;

export default component;

export const template = new BaseTemplate(component, {id, subject, schema})
