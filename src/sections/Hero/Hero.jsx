import './Hero.scss';
import Button from "@/components/Button";
import classNames from "classnames";

const Hero = (props) => {
    const {
        title,
        subtitle,
        className,
        bgUrl,
        blurOn = false,
        button = false,
        logoDark = "/icon.svg"
    } = props;
    const titleId = 'hero-title'
    return (
        <section className={classNames('hero', className)} aria-labelledby={titleId}>
            <div className={classNames('hero__pano', !button && 'no-button')} style={{background: bgUrl}}>
                <div className={classNames('hero__pano-inner container', !blurOn && 'blur')}>
                    <img
                        className="hero__play-button-image"
                        src={logoDark}
                        alt=""
                        width={56}
                        height={56}
                    />
                    <div className="hero__pano-info">
                        <h1 className="hero__title" id={titleId}>
                            {title}
                        </h1>

                        <div className="hero__description h3">
                            {subtitle}
                        </div>
                    </div>
                    {button && (
                        <Button
                            className="hero__button"
                            hasFillIcon
                            label='Рассчитать стоимость'
                        />
                    )}
                </div>
            </div>
        </section>
    )
}


export default Hero;
