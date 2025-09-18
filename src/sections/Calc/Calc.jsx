import './Calc.scss'
import Section from "@/layouts/Section";
import Field from "@/components/Field";
import Checkbox from "@/components/Checkbox";
import Button from "@/components/Button";
import Select from "@/components/Select";

const Calc = () => {
    return (

        <Section
            className="calc"
            title="Как выбрать манипулятор и рассчитать аренду"
            titleId="about-title"
            description="Поможем подобрать наиболее подходящую модель с учетом грузоподъёмности и другими важными для вас моментами"
            subtitle="Получить консультацию прямо сейчас: +7 903 738-70-00 "
        >


            <form className="calc__form" action="">

                <Select
                    label='Грузоподъемность стрелы:'
                    options={[
                        {value: '5 тонн', isSelected: true},
                        {value: '6 тонн'},
                        {value: '7 тонн'},
                        {value: '8 тонн'},
                    ]}
                />

                <Select
                    label='Длина стрелы:'
                    options={[
                        {value: '10 м', isSelected: true},
                        {value: '15 м'},
                        {value: '20 м'},
                        {value: '25 м'},
                    ]}
                />
                <Select
                    label='Грузоподъемность кузова:'
                    options={[
                        {value: '10 тонн', isSelected: true},
                        {value: '15 тонн'},
                        {value: '20 тонн'},
                        {value: '25 тонн'},
                    ]}
                />
                <Select
                    label='Объём кузова, м³:'
                    options={[
                        {value: '20 м³', isSelected: true},
                        {value: '25 м³'},
                        {value: '30 м³'},
                        {value: '40 м³'},
                    ]}
                />
                <Field
                    className="select"
                    label="Адрес, куда доставить:"
                    placeholder="Адрес"
                    isRequired
                />
                <Select
                    label='Время аренды, ч:'
                    options={[
                        {value: '4 ЧАСА — минимальный заказ', isSelected: true},
                        {value: '6'},
                        {value: '8'},
                        {value: '10'},
                    ]}
                />
                <Field
                    className="select"
                    label="Телефон:"
                    placeholder="(999) 999-99-99"
                    inputMode="tel"
                    mask="(000) 000-00-00"
                    isRequired
                />


                <div className="calc__form-actions">
                    <Checkbox
                        className="calc__form-agreement"
                        label='Даю согласие на обработку персональных данных'
                        isRequired
                    />

                    <Button
                        className="calc__form-submit button--yellow"
                        label="Рассчитать стоимость"
                        type="submit"
                    />
                </div>
            </form>


            {/*<form className="support__form" action="">

                 <Field
                    className="calc__form-cell"
                    label="Грузоподъемность стрелы:"
                    placeholder="test"
                    isRequired
                />

                <Field
                    className="support__form-cell"
                    label="Last Name"
                    placeholder="Ivanov"
                />
                <Field
                    className="support__form-cell"
                    label="Email"
                    type="email"
                    placeholder="example@example.com"
                    isRequired
                />
                <Field
                    className="support__form-cell"
                    label="Phone Number"
                    placeholder="(999) 999-99-99"
                    inputMode="tel"
                    mask="(000) 000-00-00"
                    renderBefore={(buttonClassName) => (
                        <Select
                            label="Phone number prefix"
                            buttonClassName={buttonClassName}
                            options={[
                                {value: '+7', isSelected: true},
                                {value: '+1'},
                                {value: '+2'},
                                {value: '+3'},
                            ]}
                        />
                    )}
                />
                 <Field
                    className="support__form-cell support__form-cell--wide"
                    label="Message"
                    type="textarea"
                    placeholder="Hi! I have a question..."
                    isRequired
                />
                <Select
                    label="Phone number prefix"
                    options={[
                        {value: '+7', isSelected: true},
                        {value: '+1'},
                        {value: '+2'},
                        {value: '+3'},
                    ]}
                />

                <div className="support__form-cell support__form-cell--wide support__form-cell--actions">
                    <Checkbox
                        className="support__form-agreement"
                        label="I agree with Terms of Use and Privacy Policy"
                        isRequired
                    />
                    <Button
                        className="support__form-submit-button"
                        label="Send Message"
                        type="submit"
                    />
                </div>
            </form>*/}
        </Section>

    )
}

export default Calc;
