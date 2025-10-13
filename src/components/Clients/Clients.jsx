import './Clients.scss'
import Section from "@/layouts/Section";
import Slider from "@/components/Slider";

const Clients = (props) => {
    const {title, description,sliderParams, sliderItems} = props;


    return (<>

            <Section
                className="clients"
                title={title}
                titleId="clients-title"
            >

                <Slider
                    sliderParams={sliderParams}
                    /*navigationTargetElementId={sliderNavigationId}*/
                    isBeyondTheViewportOnMobileS
                >
                    {sliderItems.map(({title, image,index}) => (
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
