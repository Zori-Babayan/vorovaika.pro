import './PrincipleCard.scss';
import Button from "@/components/Button";

const PrincipleCard = (props) => {
    const {
        title,
        description,
        index,
    } = props

    return (
        <div className="principle-card">
            <div className="principle-card__inner">{index}</div>
            <div className="principle-card__body">
                <header className="principle-card__header">
                    <h3 className="principle-card__title h3">{title}</h3>
                </header>
                <div className="principle-card__description h5">
                    <p>{description}</p>
                </div>
                <div className="principle-card__progress">
                    <div className="circle-quarters one" data-progress={index}></div>
                </div>
            </div>
        </div>
    )
}


export default PrincipleCard;
