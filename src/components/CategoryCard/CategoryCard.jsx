import './CategoryCard.scss';
import {Image} from "minista";
import Button from "@/components/Button";
import Tabs from "@/components/Tabs";

const CategoryCard = (props) => {
    const {
        massNum,
        massStr,
        title,
        image,
        price,
        priceHour,
        tabs = []
    } = props;

    return (
        <div className="category-card">
            <div className="category-card__inner">
                <div className="category-card__images">
                    {/* {images.map((imgSrc, index) => (
                    <Image
                        className="category-card__image"
                        src={imgSrc}
                        key={index}
                    />
                ))}*/}
                    <Image
                        className="category-card__image"
                        src={image}
                    />
                </div>
                <div className="category-card__info">
                    <div className="category-card__mass">
                        <span className="category-card__mass--number">
                           {massNum}
                        </span>
                        <span className="category-card__mass--string">
                            {massStr}
                        </span>
                    </div>
                    <div className="category-card__tags">
                        <span>грузовой</span>
                        <span>бортовой</span>
                    </div>
                </div>
                <h3 className="category-card__title">
                    {title}
                </h3>
            </div>

            <div className="category-card__body">
                <Tabs tabs={tabs} />
                <ul className="category-card__price--list">
                    <li className="category-card__price--item">
                        <span className="category-card__price--item-title">Стоимость за 7+1ч.</span>
                        <span className="category-card__price--item-price">{price} ₽</span>
                    </li>
                    <li className="category-card__price--item">
                        <span className="category-card__price--item-title">Переработка за 1 час:</span>
                        <span className="category-card__price--item-price">{priceHour} ₽</span>
                    </li>
                </ul>
                <Button mode='category' className='category-card__button' iconName='arrow-right' iconPosition='after' hasFill  label="К оформлению"/>

            </div>
        </div>
    )
}


export default CategoryCard;
