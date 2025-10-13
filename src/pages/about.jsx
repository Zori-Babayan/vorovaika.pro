import Hero from "@/sections/Hero";
import Devices from "@/sections/Devices";
import AboutText from "@/components/AboutText";
import Clients from "@/components/Clients";
import Informed from "@/sections/Informed";

export const metadata = {
    title: 'О нас',
}


export default function () {
    const bgUrl = "linear-gradient(0deg, rgba(255, 104, 3, .09) 34.6%, rgba(255, 254, 252, .21) 76.78%), linear-gradient(180deg, rgba(255, 198, 140, 0) 45.82%, rgba(203, 119, 35, .17) 60.36%, rgba(65, 38, 11, .41) 80.49%), url(./src/assets/images/hero/bg.png) lightgray 50% / cover no-repeat;"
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

    const clientsSliderParams = {
        slidesPerView: 1,
        slidesPerGroup: 1,
        allowTouchMove: true,
        loop: true,
        breakpoints: {
            400: {
                slidesPerView: 1
            },
            600: {
                slidesPerView: 3
            },
            1022: {
                slidesPerView: 4
            },
            1080: {
                slidesPerView: 5
            },
            1400: {
                slidesPerView: 6
            }
        }
    }
    return (
        <>
            <Hero
                title="О нас"
                subtitle="Поднимем ваш груз быстро и надежно"
                bgUrl={bgUrl}
            />
            <Devices deviceItems={[
                {
                    title: '5 манипуляторов',
                    description: 'Надежные мощные тягачи 5—9 тонн',
                },
                {
                    title: 'Быстрая подача',
                    description: 'Опытным водителем с допусками',
                },
                {
                    title: 'Честные цены',
                    description: 'Без скрытых доплат',
                }
            ]}/>
            <AboutText title="О компании"/>

            <Clients title="Клиенты" sliderParams={clientsSliderParams} sliderItems={clientsItems}/>
            <Informed sectionClassName="orang"/>
        </>
    )
}
