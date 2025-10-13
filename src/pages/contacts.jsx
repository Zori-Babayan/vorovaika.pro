import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import Field from "@/components/Field";
import Checkbox from "@/components/Checkbox/Checkbox";
import Button from "@/components/Button";

export const metadata = {
    title: 'Контакты',
}


export default function () {
    const contactsArr = [
        {
            title: "Адрес:",
            description: "000000, Москва, Калужское ш., 4"
        },
        {
            title: "График работы:",
            description: "с 9:00 до 18:00"
        },
        {
            title: "Электронная почта: ",
            description: "info@воровайка.ру"
        },
        {
            title: "Телефон: ",
            description: "+0(000)000-00-00"
        }
    ]
    return (
        <>
            <Section
                className="contacts"
            >
                <div className="contacts__inner">
                    <div className="contacts__left">
                        <div className="contacts__inner-title h2">Контакты</div>
                        <Grid className="contacts__list" columns={2}>
                            {contactsArr.map((item, index) => (
                                <div className="contacts__item" key={index}>
                                    <span className="contacts__item-title">{item.title}</span>
                                    <span className="contacts__item-description">{item.description}</span>
                                </div>
                            ))}
                        </Grid>
                    </div>
                    <div className="contacts__right">
                        <div className="contacts__inner-title h2">Оставить заявку</div>
                        <form className="contacts__form" action="">
                            <Field
                                className="contacts__form-cell"
                                label=""
                                placeholder="Имя"
                            />
                            <Field
                                className="contacts__form-cell"
                                label=""
                                placeholder="+7 (___) ___-__-__"
                                inputMode="tel"
                                mask="+7(000) 000-00-00"
                                isRequired
                            />

                            <div className="contacts__form-actions">
                                <Checkbox
                                    className="contacts__form-agreement"
                                    label='Даю согласие на обработку персональных данных'
                                    isRequired
                                />
                                <Button
                                    className="contacts__form-submit button--accent"
                                    label="Заказать звонок"
                                    type="submit"
                                />
                            </div>
                        </form>
                    </div>
                </div>

                <div className="contacts__map section">
                    <iframe
                        src="https://yandex.ru/map-widget/v1/?um=constructor%3Aabecb067327c9dae0f42966a6c5197d2143e3193b5ff9f2100d550d84ee15c59&amp;source=constructor"
                        width="100%" height="400" frameborder="0"></iframe>
                </div>
            </Section>
        </>
    )
}
