import './Principle.scss';
import className from 'classnames';
import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import PrincipleCard from "@/components/PrincipleCard";

const Principle = ({ principleItems = [], sectionClassName }) => {
    return (
        <Section className={className("principle", sectionClassName)}>
            <Grid columns={3}>
                {principleItems.map((principleItem, index) => (
                    <PrincipleCard {...principleItem} key={index}/>
                ))}
            </Grid>
        </Section>
    )
}


export default Principle;
