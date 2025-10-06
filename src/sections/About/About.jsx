import './About.scss'
import Section from "@/layouts/Section";
import Callback from "@/components/Callback";
import Button from "@/components/Button";

const About = () => {

    const callbackText = 'Профессиональные услуги манипулятора в Москве и области по доступным ценам. Подберем подходящую технику и предложим выгодные условия.'
    return (<>

            <Section
                className="about"
                title="Манипуляторы"
                titleId="about-title"
            >
                <div className="about__inner">
                    <div className="about__top">
                        <div className="about__top-images">
                            <img src="/src/assets/images/about/1.jpg" width='480' height='360' alt="img"/>
                            <img src="/src/assets/images/about/2.jpg" width='480' height='360' alt="img"/>
                        </div>
                        <div className="about__top-info">
                            <div className="about__top-title h2">
                                Что такое манипулятор и где его используют?
                            </div>
                            <div className="about__top-description h4">
                                <p>Манипулятор — это специализированная техника, объединяющая возможности крана и
                                    грузового
                                    автомобиля. Основное назначение такой техники — подъём и транспортировка грузов на
                                    строительных площадках, при монтаже конструкций, а так же, и в других областях, где
                                    требуется высокая точность и надёжность.</p>
                            </div>
                        </div>

                        <div className="about__top-all">
                            <Button mode='accent' className='about__top-all--link' href="#services-prices"
                                    hasFill label="Смотреть все"/>
                        </div>
                    </div>
                    <div className="about__bottom">
                        <div className="about__left">
                            <div className="about__left-info info">
                                <div className="info__block">
                                    <div className="info__block-title h3">в чем его особенность?</div>
                                    <div className="info__block-description h5">
                                        <p>С помощью крана-стрелы, манипулятор способен не только перевозить, но и
                                            погружать/разгружать необходимые грузы без привлечения дополнительной
                                            спецтехники или оборудования. Это удобно, выгодно и экономит ваше время.</p>
                                    </div>
                                </div>
                                <div className="info__block">
                                    <div className="info__block-title h3">манипулятор отлично подойдёт для:</div>
                                    <ul className="info__block-description h5 info__block-list">
                                        <li className="info__block-item">переезда и перевозки стройматериалов,</li>
                                        <li className="info__block-item">доставки контейнеров, бытовок, станков,</li>
                                        <li className="info__block-item">погрузки и монтажа оборудования,</li>
                                        <li className="info__block-item">перевозки негабаритных или тяжёлых грузов.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="about__right">
                            <div className="about__right-images">
                                <img src="/src/assets/images/about/3.png" width='646' height='720' alt="img"/>
                            </div>
                        </div>
                    </div>
                </div>

            </Section>
            <Callback description={callbackText}/>
        </>
    )
}

export default About;
