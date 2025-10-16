import './TwoColumnsCard.scss';
import Button from "@/components/Button";
import className from "classnames";

const TwoColumnsCard = (props) => {
    const {
        title,
        description,
        sectionClassName,
        cardItems = [],
        buttonMode,
        buttonLabel,
    } = props

    return (
        <div className={className("two-columns-card", sectionClassName)}>
            <header className=" two-columns-card__header">
                <h3 className=" two-columns-card__title h3">{title}</h3>
            </header>
            {description && (
                <div className="two-columns-card__description">{description}</div>
            )}
            <ul className="two-columns-card__list">
                {cardItems.map((item, index) => (
                    <li className="two-columns-card__item" key={index} dangerouslySetInnerHTML={{__html: item.title}}/>
                ))}
            </ul>

            <Button className='two-columns-card__button' label={buttonLabel} mode={buttonMode}/>
        </div>
    )
}


export default TwoColumnsCard;
