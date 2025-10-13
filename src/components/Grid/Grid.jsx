import './Grid.scss';
import classNames from "classnames";

const Grid = (props) => {
    const {
        columns = 1,
        children,
        className,
    } = props;

    return (
        <ul className={classNames(`${className} grid`, {
            [`grid--${columns}`]: columns > 1,
        })}>
            {children.map((column, index) => (
                <li className="grid__item" key={index}>
                    {column}
                </li>
            ))}
        </ul>
    )
}


export default Grid;
