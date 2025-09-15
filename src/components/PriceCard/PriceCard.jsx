import './PriceCard.scss';
import Button from "@/components/Button";

const PriceCard = (props) => {
    const {
        title,
        description,
        imgSrc,
    } = props

    return (
        <div className="price-card">
            <header className="price-card__header">
                <h3 className="price-card__title">{title}</h3>
            </header>
            <div className="price-card__description h4">
                <p>{description}</p>
                <svg width="56" height="28" viewBox="0 0 56 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 12.25H0.25V15.75H2V12.25ZM53.2375 15.2374C53.9209 14.554 53.9209 13.446 53.2375 12.7626L42.1006 1.62563C41.4171 0.942214 40.3091 0.942214 39.6257 1.62563C38.9423 2.30905 38.9423 3.41709 39.6257 4.1005L49.5252 14L39.6257 23.8995C38.9423 24.5829 38.9423 25.691 39.6257 26.3744C40.3091 27.0578 41.4171 27.0578 42.1006 26.3744L53.2375 15.2374ZM2 14V15.75H52.0001V14V12.25H2V14Z" fill="#1F1307"/>
                </svg>
            </div>
        </div>
    )
}


export default PriceCard;
