import './Special.scss';
import className from 'classnames';
import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import SpecialCard from "@/components/SpecialCard";

const Special = ({specialItems = [], sectionClassName, images}) => {
    return (
        <Section
            className={className("special", sectionClassName)}
            title='Спецпредложения'
            images={images}
            description='Экономьте и пользуйтесь арендой манипулятора с выгодой'
            subtitle='Актуальные скидки и выгодные условия — уже здесь. Только проверенные машины и надёжные операторы. Арендуйте с экономией, бронируйте со скидкой и будьте спокойны за результат.'
        >
            <Grid columns={2}>
                {specialItems.map((deviceItem, index) => (
                    <SpecialCard {...deviceItem} key={index}/>
                ))}
            </Grid>
        </Section>
    )
}


export default Special;
