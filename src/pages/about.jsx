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

            <Clients title="Клиенты"/>
            <Informed sectionClassName="orang"/>
        </>
    )
}
