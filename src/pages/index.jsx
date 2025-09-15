import Hero from "@/sections/Hero";
import Devices from "@/sections/Devices";
import Price from "@/sections/Price";
import About from "@/sections/About";
import Calc from "@/sections/Calc";
import TwoColumns from "@/sections/TwoColumns";
import Categories from "@/sections/Categories";
import Reviews from "@/sections/Reviews";
import Special from "@/sections/Special";
import Blog from "@/sections/Blog";
import Informed from "@/sections/Informed";
import Principle from "@/sections/Principle";

export default function () {
    return (
        <>
            <Hero/>
            <Price/>
            <Principle principleItems={[
                {
                    index: 1,
                    title: 'Выбор техники',
                    description: 'Поможем подобрать лучшее решение под ваши задачи и пожелания',
                },
                {
                    index: 2,
                    title: 'оформление',
                    description: 'Оперативно подберем и оформим договор со страховкой по вашей заявке',
                },
                {
                    index: 3,
                    title: 'Техника у вас',
                    description: 'Опытный водитель приедет по адресу на выбранном манипуляторе',
                }
            ]}/>
            <About/>
            <Calc/>
            <Devices sectionClassName="yellow" deviceItems={[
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
            <TwoColumns/>
            <Categories/>
            <Reviews/>
            <Special specialItems={[
                {
                    title: 'на первый заказ',
                    percent: '5%',
                    buttonLabel: 'Воспользоваться',
                    modeBg: 'orange',
                    modeBtn: 'dark hover--light',
                },
                {
                    title: 'на аренду от 24 часов',
                    percent: '8%',
                    buttonLabel: 'Воспользоваться',
                    modeBtn: 'light hover--dark',
                }
            ]}/>
            <Blog/>
            <Informed sectionClassName="orang" deviceItems={[
                {
                    title: 'Выбор техники',
                    description: 'Поможем подобрать лучшее решение под ваши задачи и пожелания',
                }
            ]}/>
        </>
    )
}
