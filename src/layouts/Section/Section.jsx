import './Section.scss';
import classNames from "classnames";

const Section = (props) => {

    const {
        className, title, subtitle, titleId, description, actions, isActionsHiddenOnMobile = false, children,
    } = props;
    return (<section
        className={classNames(className, 'section container')}
        aria-labelledby={titleId}
    >
        <header className="section__header">
            <div className="section__info">
                <h2 className="section__title h2" id={titleId}>
                    {title}
                </h2>
                {description && <div className="section__description h4">
                    <p>{description}</p>
                    {subtitle && <div className="section__subtitle h5">
                        <p>{subtitle}</p>
                    </div>}
                </div>}
            </div>
            {actions && <div className={classNames('section__actions', {
                'hidden-mobile': isActionsHiddenOnMobile,
            })}
            >
                {actions}
            </div>}
        </header>
        <div className="section__body">
            {children}
        </div>
    </section>)
}


export default Section;
