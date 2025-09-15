import './Logo.scss'
import classNames from "classnames";

const Logo = (props) => {
    const {
        className,
        loading = 'lazy',
        src = '/logo.svg',
        width = 180,
        height = 72,
    } = props;

    const title = 'Home'
    return (
        <a className={classNames(className, 'logo')}
           href='/'
           title={title}
           aria-label={title}
        >
            <img
                className="logo__image"
                src={src}
                alt=''
                width={width}
                height={height}
                loading={loading}
            />
        </a>
    )
}

export default Logo
