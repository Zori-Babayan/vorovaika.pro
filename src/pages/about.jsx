import Hero from "@/sections/Hero";
import Devices from "@/sections/Devices";
import AboutText from "@/components/AboutText";
import Clients from "@/components/Clients";
import Informed from "@/sections/Informed";

export const metadata = {
    title: 'О нас',
}


export default function () {
    return (
        <>
            <Hero
                title="О нас"
                subtitle="Поднимем ваш груз быстро и надежно"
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
