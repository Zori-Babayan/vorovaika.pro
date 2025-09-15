import './Price.scss';
import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import PriceCard from "@/components/PriceCard";
import Button from "@/components/Button";

const Price = () => {
    const deviceItems = [
        {
            title: '5 ТОНН',
            description: 'от 16 000 ₽',
            imgSrc: '/devices/1.svg'
        },
        {
            title: '6 тонн',
            description: 'от 16 000 ₽',
            imgSrc: '/devices/2.svg'
        },
        {
            title: '7 тонн',
            description: 'от 16 000 ₽',
            imgSrc: '/devices/3.svg'
        },
        {
            title: '8 тонн',
            description: 'от 16 000 ₽',
            imgSrc: '/devices/4.svg'
        },
        {
            title: '9 тонн',
            description: 'от 16 000 ₽',
            imgSrc: '/devices/5.svg'
        },
    ];
    return (
        <Section
            className="price"
            title="Техника и цены"
            titleId="price-title"
        >
            <div className="grid__inner">
                <span className="grid__inner-title h3">манипуляторы</span>
                <span className="grid__inner-description h4">Стоимость за 7+1 часов</span>
            </div>
            <Grid>
                {deviceItems.map((deviceItem, index) => (
                    <PriceCard {...deviceItem} key={index}/>
                ))}
            </Grid>
            <div className="price__actions">
                <Button
                    className='price__actions--callback'
                    mode='accent'
                    label='Заказать звонок'
                />
                <Button
                    className='price__actions--calc'
                    mode='dark'
                    label='Рассчитать стоимость'
                />
            </div>
        </Section>
    )
}


export default Price;
