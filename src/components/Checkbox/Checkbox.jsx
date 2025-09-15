import './Checkbox.scss'
import classNames from "classnames";

const CheckBox = (props) => {
    const {
        className,
        id = 12/*getIdFromTitle(props.label)*/,
        label,
        isRequired,
    } = props

    return (
        <label
            className={classNames(className, 'Select')}
            htmlFor={id}
        >
            <input
                className="checkbox__input"
                id={id}
                type="checkbox"
                required={isRequired}
            />
            <span className="checkbox__label">
                {label}
            </span>

        </label>
    )
}

export default CheckBox