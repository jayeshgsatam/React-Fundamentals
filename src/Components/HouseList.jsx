import useHouses from "../hooks/useHouses";
import HouseRow from "./HouseRow";
import loadingStatus from "../helpers/loadingStatus";
import LoadingIndicator from "./LoadingIndicator";

/* const houseArray = [
  {
    id: 1,
    address: "12 Valley of Kings, Geneva",
    country: "Switzerland",
    price: 900000,
  },
  {
    id: 2,
    address: "89 Road of Forks, Bern",
    country: "Switzerland",
    price: 500000,
  },
]; */


/* const HouseList = ({selectHouse}) => { */
const HouseList = () => {
    
    const { houses, setHouses, loadingState } = useHouses();

        if (loadingState !== loadingStatus.loaded) {
        return <LoadingIndicator loadingState={loadingState} />;
    }

    const addHouse = () => {
        
        const url = 'https://localhost:50001/house';
        const payload = { address: 'New House', country: 'New Country', price: 1000 };

        const addHouseAsync = async () => {

            try {
                    const response = await fetch(url, {
                        method: 'POST', // HTTP method
                        headers: {
                            'Content-Type': 'application/json' // Tells the server we are sending JSON
                        },
                        body: JSON.stringify(payload) // Converts JavaScript object to JSON string
                    });

                    const house = await response.json();

                    if (house.id === 0) {
                        alert('Failed to add house');
                        //throw new Error('Failed to add house');
                    }
                    else {
                        alert('Added house');
                        setHouses([
                        ...houses,
                        {
                            id: house.id,
                            address: house.address,
                            country: house.country,
                            price: house.price,
                        }]);
                    }

                } catch (error) {
                    console.error('Error posting data:', error);
                }

                

                
        }

        addHouseAsync();

        /* setHouses([
            ...houses,
            {
                id: 6,
                address: "New House",
                country: "New Country",
                price: 1000000,
            },
        ]); */
    };

    return (
        <>
        <div className="row mb-2">
            <h5 className="themeFontColor text-center">
                Houses currently on the market
            </h5>
        </div>
        <table className="table table-hover">
            <thead>
                <tr>
                <th>Address</th>
                <th>Country</th>
                <th>Asking Price</th>
                </tr>
            </thead>
            <tbody>
                {/* {houses.map(h => <HouseRow key = {h.id} 
                selectHouse={selectHouse} house = {h} />)} */}
                {houses.map(h => <HouseRow key = {h.id} 
                 house = {h} />)}
            </tbody>
        </table>
        <button onClick={addHouse} className="btn btn-primary">
            Add
        </button>
        </>
    );
};

export default HouseList;

