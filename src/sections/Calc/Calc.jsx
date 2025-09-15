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
                    label='SELECT'
                    options={[
                        {value: '5 тонн', isSelected: true},
                        {value: '6 тонн'},
                        {value: '7 тонн'},
                        {value: '8 тонн'},
                    ]}
                />
                <Field
                    className="calc__form-cell"
                    label="Грузоподъемность стрелы:"
                    placeholder="test"
                    isRequired
                />
                <Field
                    className="calc__form-cell"
                    label="Телефон"
                    placeholder="(999) 999-99-99"
                    inputMode="tel"
                    mask="(000) 000-00-00"
                />
                <div className="calc__form-cell--actions">
                    <Checkbox
                        className="calc__form-agreement"
                        label='Даю согласие на обработку персональных данных'
                        isRequired
                    />

                    <Button
                        className="calc__form-submit-button"
                        label="Рассчитать стоимость"
                        type="submit"
                    />
                </div>
            </form>

        </Section>

    )
}

export default Calc;
