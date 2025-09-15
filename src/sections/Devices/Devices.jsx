import './Devices.scss';
import className from 'classnames';
import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import DeviceCard from "@/components/DeviceCard";

const Devices = ({ deviceItems = [], sectionClassName }) => {
    return (
        <Section className={className("devices", sectionClassName)}>
            <Grid columns={3}>
                {deviceItems.map((deviceItem, index) => (
                    <DeviceCard {...deviceItem} key={index}/>
                ))}
            </Grid>
        </Section>
    )
}


export default Devices;
