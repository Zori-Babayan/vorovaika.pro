import './Hero.scss';
import Button from "@/components/Button";

const Hero = () => {
    const titleId = 'hero-title'
    return (
        <section className="hero" aria-labelledby={titleId}>
            <div className="hero__pano">
                <div className="hero__pano-inner container">
                    <img
                        className="hero__play-button-image"
                        src="/icon-light.svg"
                        alt=""
                        width={56}
                        height={56}
                    />
                    <div className="hero__pano-info">
                        <h1 className="hero__title" id={titleId}>
                            Aренда манипулятора в Москве и области
                        </h1>

                        <div className="hero__description h3">
                            ваш груз в надежных руках
                        </div>
                    </div>

                    <Button
                        className="hero__button"
                        hasFillIcon
                        label='Рассчитать стоимость'
                    />
                </div>
            </div>
        </section>
    )
}


export default Hero;
