import './Categories.scss';
import Section from "@/layouts/Section";
import CategoryCard from "@/components/CategoryCard";
import Slider from "@/components/Slider";
import SliderNavigation from "@/components/Slider/components/SliderNavigation";
import {categoryItems} from "./categoryItems";
import Logo from "@/components/Logo";

const Categories = () => {
    const sliderNavigationId = "categories-slider-navigation";

    const categoriesSliderParams = {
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

            580: {
                slidesPerView: 1.15,
                spaceBetween: 20,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            676: {
                slidesPerView: 1.35,
                spaceBetween: 20,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            768: {
                slidesPerView: 1.35,
                spaceBetween: 20,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            900: {
                slidesPerView: 1.75,
                spaceBetween: 20,
                slidesPerGroup: 1,
                allowTouchMove: true,
            },
            1024: {
                slidesPerView: 2,
                slidesPerGroup: 1,
                spaceBetween: 20,
                allowTouchMove: false,
            },
            1200: {
                slidesPerView: 2.35,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1390: {
                slidesPerView: 2.75,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1541: {
                slidesPerView: 3,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
            1725: {
                slidesPerView: 3.47,
                slidesPerGroup: 1,
                spaceBetween: 10,
                allowTouchMove: false,
            },
        }
    }



    return (
        <Section
            className="categories"
            title="Манипуляторы по тоннажу"
            titleId="categories-title"
            description="Выбор манипулятора определяется задачами, которые вы намерены решить"
            subtitle="Мы специализируемся на предоставлении в аренду манипуляторов в Москве и области, гарантируя надёжные и профессиональные услуги для строительных и монтажных работ. Наш автопарк включает пять современных машин, проверенных временем и идеально подходящих под выполнение различных задач и определённые требования."

            isActionsHiddenOnMobile
        >
            <Slider
                sliderParams={categoriesSliderParams}
                /*navigationTargetElementId={sliderNavigationId}*/
                isBeyondTheViewportOnMobileS
            >
                {categoryItems.map((categoryItem, index) => (
                    <CategoryCard
                        {...categoryItem}
                        key={index}
                    />
                ))}
            </Slider>
        </Section>
    )
}

export default Categories;
