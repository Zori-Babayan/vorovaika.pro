import './Reviews.scss';
import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import TwoColumnsCard from "@/components/TwoColumnsCard";
import {categoryItems} from "@/sections/Categories/categoryItems";
import Slider from "@/components/Slider";
import ReviewCard from "@/components/ReviewCard";
import {reviewItems} from "@/sections/Reviews/reviewItems";

const Reviews = () => {

    const reviewsSliderParams = {
        slidesPerView: 2,
        slidesPerGroup: 1,
        spaceBetween: 0,
        allowTouchMove: true,
        loop: true,
        breakpoints: {
            300: {
                slidesPerView: 1.10,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: true,
            },
            400: {
                slidesPerView: 1.50,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: true,
            },

            500: {
                slidesPerView: 2,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: true,
            },

            580: {
                slidesPerView: 2.55,
                spaceBetween: 10,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            800: {
                slidesPerView: 3,
                spaceBetween: 10,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            1022: {
                slidesPerView: 1.65,
                spaceBetween: 10,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            1200: {
                slidesPerView: 1.75,
                spaceBetween: 10,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            1280: {
                slidesPerView: 1.85,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1400: {
                slidesPerView: 2,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1500: {
                slidesPerView: 2.55,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1610: {
                slidesPerView: 2.75,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1725: {
                slidesPerView: 3,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
        }
    }

     const clientsItems = [
        {
            title: 'Индиго-м',
            image: '/src/assets/images/clients/1.png',
        },
         {
            title: 'Петрович',
            image: '/src/assets/images/clients/2.png',
        },
         {
            title: 'стройка+',
            image: '/src/assets/images/clients/3.png',
        },
         {
            title: 'Мегастрой',
            image: '/src/assets/images/clients/4.png',
        },
         {
            title: 'МскСервис Строй',
            image: '/src/assets/images/clients/5.png',
        },
         {
            title: 'Постфактум',
            image: '/src/assets/images/clients/6.png',
        },
    ]

    return (
        <Section className="review">
            <Grid columns={2}>
                <div className="left dark">
                    <h3 className="left__title">Отзывы</h3>
                    <Slider
                        sliderParams={reviewsSliderParams}
                        /*navigationTargetElementId={sliderNavigationId}*/
                        isBeyondTheViewportOnMobileS
                    >
                        {reviewItems.map((categoryItem, index) => (
                            <ReviewCard
                                {...categoryItem}
                                key={index}
                            />
                        ))}
                    </Slider>
                </div>
                <div className="right">
                    <h3 className="right__title">Клиенты</h3>
                    <ul className="clients-card__list">
                        {clientsItems.map(({title, image,index}) => (
                            <li className="clients-card" key={index}>
                                <img className="clients-card__logo" src={image} alt=""/>
                                <span className="clients-card__title h4">{title}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Grid>
        </Section>
    )
}


export default Reviews;
