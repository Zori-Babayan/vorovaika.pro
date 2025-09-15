import './SpecialCard.scss';
import classNames from "classnames";
import Button from "@/components/Button";

const SpecialCard = (props) => {
    const {
        title,
        buttonLabel,
        percent,
        modeBg = '',
        modeBtn='',
    } = props

    return (
        <div className={classNames('special-card', {
            [`special-card--${modeBg}`]: modeBg,
        })}>
            <header className="special-card__header">
                <span className="special-card__percent">{percent}</span>
                <h3 className="special-card__title h3"><span>Скидка</span> {title}</h3>
            </header>
            <Button mode={modeBtn} className='special-card__button' iconName='arrow-right' iconPosition='after' hasFill  label={buttonLabel}/>
        </div>
    )
}


export default SpecialCard;
