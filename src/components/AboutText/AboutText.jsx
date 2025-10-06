import './AboutText.scss'
import Section from "@/layouts/Section";
import Callback from "@/components/Callback";

const AboutText = (props) => {
    const {title, description} = props;

    const callbackText = 'Аренда манипулятора в Москве и Московской области от компании «vorovaika» — это выгодные условия, профессиональный подход и четкое выполнение задач. Заказывайте прямо сейчас по телефону: +7 903 738-70-00 — поможем выбрать нужную технику и точно рассчитаем цену.'
    return (<>

            <Section
                className="about-text"
                title={title}
                titleId="about-title"
            >
                <div className="about-text__inner">
                    <div className="about-text__info">
                        <div className="info__block">
                            <div className="info__block-title h2">{title}</div>
                            <div className="info__block-description h5">
                                <p>
                                    Компания «vorovaika» предлагает профессиональные услуги по перевозке
                                    строительных и
                                    негабаритных грузов в МСК и по всей московской области. В нашем распоряжении
                                    —
                                    собственный автопарк из 5 единиц спецтехники: надежные воровайки с различной
                                    грузоподъемностью, которые подойдут для решения задач любой сложности. Мы
                                    выполняем
                                    заказы точно в срок, без простоев и с учетом всех пожеланий клиента.
                                    Наша техника проходит регулярное обслуживание, а все водители имеют опыт
                                    работы от 5
                                    лет. Благодаря этому мы гарантируем безопасность перевозки и сохранность
                                    груза. Если
                                    техника свободна, то можем подать машину уже в течение часа, но лучше
                                    заказывать
                                    заранее — с точной датой и временем прибытия.
                                </p>
                            </div>
                        </div>
                        <div className="info__block">
                            <div className="info__block-title">Преимущества аренды у нас:</div>
                            <ul className="info__block-description h5 info__block-list">
                                <li className="info__block-item">выгрузка и погрузка осуществляется собственным
                                    краном;
                                </li>
                                <li className="info__block-item">фиксированная стоимость без скрытых доплат;
                                </li>
                                <li className="info__block-item">возможность работать посменно или почасово;
                                </li>
                                <li className="info__block-item">прозрачная цена по каждому заказу — от 3 тонн
                                    до 10
                                    тонн.
                                </li>
                            </ul>
                        </div>
                        <div className="info__block-description h5">
                            <p>
                                Компания работает по всей московской области, включая МСК и ближайшие районы. Мы
                                помогаем частным лицам, строительным компаниям и владельцам бизнеса взять
                                воровайку под
                                любые задачи — от вывоза мусора до перевозки крупногабаритных элементов. Услуга
                                востребована и на площадках вроде «Авито», но аренда через компанию выгоднее —
                                без риска
                                и простоев.
                            </p>
                            <p>
                                Мы не размещаем «липовые» объявления на Авито и не завышаем стоимость.
                                Предлагаем взять
                                манипулятор в аренду без посредников, напрямую от владельца техники. Если вам
                                нужно
                                заказать манипулятор в Москве — вы попали по адресу.
                            </p>
                        </div>
                    </div>


                        <div className="about-text__images">
                            <img src="/src/assets/images/about/3.png" width='646' height='720' alt="img"/>
                        </div>

                </div>
            </Section>

            <Callback description={callbackText} calcButton/>
        </>
    )
}

export default AboutText;
