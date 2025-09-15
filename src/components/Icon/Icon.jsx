import './Icon.scss'
import classNames from 'classnames'
import { Icon as MinistaIcon } from 'minista'

const Icon = (props) => {
    const {
        className,
        name,
        fill,    // только если передано явно
        stroke,  // только если передано явно
    } = props

    // Базовые пропсы
    const iconProps = { iconId: name }

    // Добавляем fill только если передан явно
    if (fill !== undefined) {
        iconProps.fill = fill
    }

    // Добавляем stroke только если передан явно
    if (stroke !== undefined) {
        iconProps.stroke = stroke
    }

    return (
        <span className={classNames(className, 'icon')}>
            <MinistaIcon {...iconProps} />
        </span>
    )
}

export default Icon