import './Clients.scss'
import Section from "@/layouts/Section";
import Slider from "@/components/Slider";

const Clients = (props) => {
    const {title, description} = props;

    const clientsItems = [
        {
            title: 'Индиго-м',
            image: '/src/assets/images/clients/1.png',
        },
        {
            title: 'Петрович',
            image: '/src/assets/images/clients/2.png',
        },
        {
            title: 'стройка+',
            image: '/src/assets/images/clients/3.png',
        },
        {
            title: 'Мегастрой',
            image: '/src/assets/images/clients/4.png',
        },
        {
            title: 'МскСервис Строй',
            image: '/src/assets/images/clients/5.png',
        },
        {
            title: 'Постфактум',
            image: '/src/assets/images/clients/6.png',
        },
    ]
    const clientsSliderParams = {
        slidesPerView: 1,
        slidesPerGroup: 1,
        allowTouchMove: true,
        loop: true,
        breakpoints: {
            400: {
                slidesPerView: 1
            },
            600: {
                slidesPerView: 3
            },
            1022: {
                slidesPerView: 4
            },
            1080: {
                slidesPerView: 5
            },
            1400: {
                slidesPerView: 6
            }
        }
    }
    return (<>

            <Section
                className="clients"
                title={title}
                titleId="clients-title"
            >

                <Slider
                    sliderParams={clientsSliderParams}
                    /*navigationTargetElementId={sliderNavigationId}*/
                    isBeyondTheViewportOnMobileS
                >
                    {clientsItems.map(({title, image,index}) => (
                        <div className="clients-card" key={index}>
                            <img className="clients-card__logo" src={image} alt=""/>
                            <span className="clients-card__title h4">{title}</span>
                        </div>
                    ))}
                </Slider>

            </Section>

        </>
    )
}

export default Clients;
