import './BlogCard.scss';
import {Image} from "minista";
import Button from "@/components/Button";
import Tabs from "@/components/Tabs";

const BlogCard = (props) => {
    const {
        href,
        title,
        image,
        description
    } = props;

    return (
        <div className="blog-card">
            <div className="blog-card__inner">
                <div className="blog-card__images">
                    <Image
                        className="blog-card__image"
                        src={image}
                    />
                </div>
                <h3 className="blog-card__title">
                    {title}
                </h3>
            </div>
            <div className="blog-card__body">
                <div className="blog-card__description">
                    {description}
                </div>
                <Button mode='dark' className='blog-card__button' href={href} iconName='arrow-right' iconPosition='after' hasFill  label="узнать больше"/>
            </div>
        </div>
    )
}


export default BlogCard;
