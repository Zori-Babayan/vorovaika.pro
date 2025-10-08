import './Callback.scss'
import Button from "@/components/Button";
import classNames from "classnames";


const Callback = (props) => {

    const {
        description,
        className,
        calcButton = false,
        introSection = []
    } = props;

    return (
        <>
            {introSection.length > 0 &&
                <>
                    {introSection.map((intro, index) => (
                        <section className="callback__intro section container" key={index}>
                            <span className="callback__intro-title h2">
                                {intro.title}
                            </span>
                            <span className="callback__intro-description">
                                <p>{intro.description}</p>
                            </span>

                        </section>
                    ))}
                </>

            }
            <section className="callback section container">
                <div className="callback__logo">
                    <img
                        className="hero__play-button-image"
                        src="/icon-light.svg"
                        alt=""
                        width={72}
                        height={72}
                    />
                </div>
                <div className="callback__description h4">
                    <p>{description}</p>
                </div>
                <div className="callback__phone h4">
                    <Button
                        href="tel:+79037387000"
                        className='callback__phone--link'
                        mode='link'
                        label='+ 7 903 738-70-00'
                    />
                </div>
                <div className={classNames(className, 'callback__button', calcButton && 'flex')}>
                    <Button
                        className='price__actions--callback'
                        mode='accent'
                        label='Заказать звонок'
                    />

                    {calcButton && (
                        <Button
                            className='price__actions--calc'
                            mode='dark'
                            label='Рассчитать стоимость'
                        />
                    )}
                </div>
            </section>
        </>
    )
}

export default Callback;