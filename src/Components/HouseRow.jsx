import { useContext } from "react";
import currencyFormatter from "../helpers/currencyFormatter";
import navigationContext from "../navigation/navigationContext";
import navValues from "../navigation/navValues";
import { useNavigate } from "react-router";

/* const HouseRow = ({ house , selectHouse }) => { */
const HouseRow = ({ house }) => {

    /* const { navigate } = useContext(navigationContext); */
    const navigate = useNavigate();
    return (
        /* <tr onClick={() => selectHouse(house)}  > */
        /* <tr onClick={() => navigate(navValues.house, house)}  > */
        <tr onClick={() => navigate('/house', { state: { house } })}  >
            <td>{house.address}</td>
            <td>{house.country}</td>
            <td className={house.price >= 500000 ? "text-primary" : ""}>
                {currencyFormatter.format(house.price)}
            </td>
        </tr>
    );
};

export default HouseRow;