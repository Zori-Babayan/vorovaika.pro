import './Informed.scss';
import className from 'classnames';
import Section from "@/layouts/Section";
import Grid from "@/components/Grid";
import DeviceCard from "@/components/DeviceCard";
import Button from "@/components/Button";

const Informed = ({ deviceItems = [], sectionClassName }) => {
    return (
        <Section
            title='будьте в курсе'
            description='Узнавайте первыми о наших акциях, новинках и скидках'
            className={className("informed", sectionClassName)}>
            <div className="informed__form-container">
                <form action="/submit" method="POST" className="informed__form">
                    <div className="informed__form-input">
                        <input type="email" id="email" name="email" required placeholder="ваш. эл. адрес"/>
                    </div>
                    <Button
                        mode='dark hover--light'
                        type="submit"
                        className='informed__form__button'
                        iconName='arrow-right'
                        iconPosition='after'
                        hasFill
                        label="Подписаться"/>
                </form>
            </div>
        </Section>
    )
}


export default Informed;
