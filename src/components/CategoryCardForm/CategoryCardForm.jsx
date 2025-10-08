import './CategoryCardForm.scss'
import Field from "@/components/Field";
import Checkbox from "@/components/Checkbox";
import Button from "@/components/Button";

const CategoryCardForm = () => {
    return (
        <div className="category-card category-card__form">
            <div className="category-card__inner">
                <div className="category-card__images"><img
                    src="/src/assets/images/categories/action/4.png"
                    sizes="(min-width: 465px) 465px, 100vw" width="465" height="330" alt=""
                    decoding="async" loading="lazy" className="category-card__image"/></div>
                <div className="category-card__info">
                    <div className="category-card__mass"><span
                        className="category-card__mass--number">*</span><span
                        className="category-card__mass--string">Мне нужно другое</span></div>

                </div>

            </div>
            <form className="" action="">
                <Field
                    className="category-card__form-cell"
                    label=""
                    placeholder="Имя"
                />
                <Field
                    className="category-card__form-cell"
                    label=""
                    placeholder="Телефон"
                    inputMode="tel"
                    mask="(000) 000-00-00"
                    isRequired
                />

                <Field
                    className="category-card__form-cell category-card__form-cell--wide"
                    label=""
                    type="textarea"
                    placeholder="Опишите, что вам нужно и мы свяжемся с вами в течение 30 минут"
                    isRequired
                />
                <div className="category-card__form-actions">
                    <Checkbox
                        className="category-card__form-agreement"
                        label='Даю согласие на обработку персональных данных'
                        isRequired
                    />
                    <Button
                        className="category-card__form-submit button--yellow"
                        label="Отправить заявку"
                        type="submit"
                    />
                </div>
            </form>
        </div>


    )
}

export default CategoryCardForm;
