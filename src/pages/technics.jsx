import Hero from "@/sections/Hero";
import Technics from "@/components/Technics";
import Callback from "@/components/Callback";
import Slider from "@/components/Slider";
import Section from "@/layouts/Section";

export const metadata = {
    title: 'Манипуляторы',
}


export default function () {
    const bgUrl = "linear-gradient(0deg, rgba(248, 54, 0, 0.60) 0%, rgba(249, 212, 35, 0.60) 100%), linear-gradient(0deg, rgba(255, 125, 39, 0.75) -4.32%, rgba(255, 201, 94, 0.75) 99.18%), url(\"./src/assets/images/hero/technics.png\") lightgray 50% / contain no-repeat;"
    const callbackText = 'Нужна аренда техники в Москве? Обращайтесь в компанию «vorovaika» — у нас собственные манипуляторы, профессиональный подход и отличные условия! '
    const introSection = [
        {
            title: "Ключевые преимущества аренды у нас:",
            description: "Компания «vorovaika» предлагает услуги по аренде строительной техник с гарантией точного соблюдения сроков. В нашем парке представлены манипуляторы для различных задач — от перевозки стройматериалов до работы с негабаритными грузами. Мы учитываем особенности московского трафика, дорожной обстановки и подбираем оптимальные машины под каждый запрос.\n" +
                "Мы не просто предоставляем технику, а берем на себя решение ваших задач. Наши условия прозрачны, цены — конкурентные, а подход — индивидуальный. Парк регулярно обновляется, чтобы соответствовать требованиям современного строительства и обеспечивать максимальную надежность в работе."
        }
    ]

    const ourWork = [
        {
            title: '',
            image: '/src/assets/images/technics/image1.png',
        },
        {
            title: '',
            image: '/src/assets/images/technics/image2.png',
        },
        {
            title: '',
            image: '/src/assets/images/technics/image3.png',
        },
        {
            title: '',
            image: '/src/assets/images/technics/image1.png',
        },
        {
            title: '',
            image: '/src/assets/images/technics/image2.png',
        },
        {
            title: '',
            image: '/src/assets/images/technics/image3.png',
        },

    ]
    const ourWorkSliderParams = {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 10,
        allowTouchMove: true,
        loop: true,
        breakpoints: {
            400: {
                slidesPerView: 1
            },
            600: {
                slidesPerView: 2
            },
            1400: {
                slidesPerView: 3
            }
        }
    }
    return (
        <>
            <Hero
                title="Манипуляторы"
                subtitle="Выбор манипулятора под ваши задачи"
                className="technics"
                bgUrl={bgUrl}
                blurOn
                button
            />
            <Technics/>
            <Callback description={callbackText} introSection={introSection}/>

            <Section
                className="technics__ourWorks ourWorks"
                title='Наша техника в работе'
                titleId="ourWorks-title"
            >
                <Slider sliderParams={ourWorkSliderParams}>
                    {ourWork.map(({image}, index) => (
                        <div className="ourWorks-card" key={index}>
                            <img className="ourWorks-card__logo" src={image} alt=""/>
                        </div>
                    ))}
                </Slider>
            </Section>

        </>
    )
}
