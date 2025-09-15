import './ReviewCard.scss';
import {Image} from "minista";

const ReviewCard = (props) => {
    const {
        title,
        image,
        review,
    } = props;

    return (
        <div className="review-card">
            <div className="review-card__inner">
                <div className="review-card__info">
                    <div className="review-card__mass">
                        <Image
                            className="review-card__image"
                            src={image}
                        />
                    </div>
                    <div className="review-card__tags">
                        частный застройщик
                    </div>
                </div>
                <h4 className="review-card__title">
                    {title}
                </h4>
            </div>

            <div className="review-card__body">
                {review}
            </div>
        </div>
    )
}


export default ReviewCard;
