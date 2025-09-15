import './DeviceCard.scss';

const DeviceCard = (props) => {
    const {
        title,
        description,
        imgSrc,
    } = props

    return (
        <div className="device-card">
            <header className="device-card__header">
                <h3 className="device-card__title h3">{title}</h3>
            </header>
            <div className="device-card__description h5">
                <p>{description}</p>
            </div>
        </div>
    )
}


export default DeviceCard;
