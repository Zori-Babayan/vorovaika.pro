import './Footer.scss'
import Logo from '@/components/Logo'
import Button from "@/components/Button";

const Footer = () => {
    const menuItems = [
        {
            title: 'О компании',
            links: ['Блог', 'Отзывы', 'Клиенты', 'Контакты'],
        },
        {
            title: 'Манипуляторы',
            links: [{num: '5', span: 'тонн'}, {num: '6', span: 'тонн'}, {num: '7', span: 'тонн'}, {num: '8', span: 'тонн'}, {num: '9', span: 'тонн'}],
        },
        {
            title: 'Услуги и цены',
            links: ['Прайс-лист', 'Расчет стоимости', 'Спецпредложения'],
        },
        {
            title: 'Клиентам',
            links: ['Аренда  и оплата', 'Вопросы и ответы', 'Политика конфиденциальности', 'Соглашение на обработку персональных данных'],
        }
    ]

    const soc1als = [

        {
            label: 'phone',
            iconName: 'phone',
        },
    ]

    return (
        <footer className="footer">
            <div className="footer__inner container">
                <div className="footer__top">
                    <div className="footer__top-logo">
                        <Logo src='/logo-footer.svg' height={36}/>
                        <div className="footer__top-logo--title">
                            Аренда манипулятора — быстро, доступно и профессионально
                        </div>
                    </div>
                    <div className="footer__top-title h3">
                        ваш груз в <br/> надежных руках
                    </div>
                    <div className="footer__top-contact">
                        <div className="footer__top-contact--info">
                            <Button
                                href="tel:+79037387000"
                                className="footer__top-contact--phone h5"
                                label="+79037387000"
                            />
                            <div className="footer__top-contact--work h6">
                                Ежедневно 9:00—21:00
                            </div>
                        </div>
                        <div className='footer__top-soc1als'>
                            <ul className="soc1al__list">
                                {soc1als.map(({label, iconName}, index) => (
                                    <li className="soc1al__item" key={index}>
                                        <Button
                                            className="soc1al__link"
                                            mode="black-10"
                                            href="/"
                                            target="_blank"
                                            label={label}
                                            isLabelHidden
                                            iconName={iconName}
                                            hasFillIcon
                                        />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
                <nav className="footer__menu">
                    {menuItems.map(({title, links}, index) => (
                        <div className="footer__menu-column" key={index}>
                            <a className="footer__menu-title h4" href="/">{title}</a>
                            {links?.length > 0 && (
                                <ul className="footer__menu-list">
                                    {links.map((link, index) => (
                                        <li className="footer__menu-item" key={index}>
                                            <a className="footer__menu-link" href="/">
                                                {typeof link === 'string' ? (
                                                    link
                                                ) : (
                                                    <>
                                                        <span>{link.num}</span>
                                                        <span>{link.span}</span>
                                                    </>
                                                )}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </nav>
                <div className="footer__extra">
                    <p className="footer__slogan">Аренда манипуляторов: быстро, доступно и профессионально</p>
                    <p className="footer__coopyriting">
                        ©
                        <time dateTime="2025">2025</time>
                        <span>VOROVAIKA.PRO</span>
                    </p>
                    <p className="footer__developer">
                        Разработка и продвижение сайта:
                        <a href="https://arseniy.agency/" target="_blank">
                            Arseniy Agency
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer