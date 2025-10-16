import './Section.scss';
import classNames from "classnames";

const Section = (props) => {

    const {
        className,
        title,
        subtitle,
        titleId,
        description,
        actions,
        images = [],
        isActionsHiddenOnMobile = false,
        bgUrl,
        children,
    } = props;
    return (<section
        className={classNames(className, 'section container')}
        aria-labelledby={titleId}
        style={{background: bgUrl}}
    >
        <header className="section__header">
            <div className="section__info">
                <h2 className="section__title h2" id={titleId}>
                    {title}
                </h2>
                {(description || subtitle) &&
                    <div className="section__description h4">
                        {description && <p>{description}</p>}
                        {subtitle && <div className="section__subtitle h5">
                            <p>{subtitle}</p>
                        </div>}
                    </div>
                }
            </div>

            {images.length > 0 &&
                <>
                    {images.map((image, index) => (
                        <div className="section__images"
                             style={{width: `${image.width}px`, height: `${image.height}px`}}>
                            <img
                                key={index}
                                src={image.src}
                                width={image.width}
                                height={image.height}
                                alt={image.alt}
                            />
                        </div>
                    ))}
                </>
            }

            {actions &&
                <div className={classNames('section__actions', {
                    'hidden-mobile': isActionsHiddenOnMobile,
                })}>
                    {actions}
                </div>
            }
        </header>
        <div className="section__body">
            {children}
        </div>
    </section>)
}


export default Section;
