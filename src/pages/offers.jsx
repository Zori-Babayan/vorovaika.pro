import Special from "@/sections/Special";

export const metadata = {
    title: 'О нас',
}


export default function () {
    const imagesArr = [
        {
            src: "/src/assets/images/about/3.png",
            alt: "about",
            width: "581",
            height: "336",
        }
    ]
    return (
        <>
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
            ]} images={imagesArr} sectionClassName="offers-page"/>
        </>
    )
}
