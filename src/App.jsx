import Banner from "./Components/Banner"
import "./app.css"
import HouseList from "./Components/HouseList";
import { useState, useCallback } from "react";
import navValues from "./navigation/navValues";
import ComponentPicker from "./Components/ComponentPicker";
import navigationContext from "./navigation/navigationContext";
import { BrowserRouter, Route, Routes } from "react-router";
import House from "./Components/House";

/* 
import House from "./Components/House";
 */

function App() {
  /* const [selectedHouse, setSelectedHouse] = useState();

  const setSelectedHouseWrapper = (house) => {
    //do checks on house
    setSelectedHouse(house);
  }; */

  /* const navigate = useCallback(
    (navTo, param) => setNav({ current: navTo, param, navigate }), []
  );
  const [nav, setNav] = useState({ current: navValues.home, navigate }); */

  return (

    <BrowserRouter>
      <Banner>Providing houses all over the world</Banner>
      <Routes>
        <Route index element={<HouseList />} />
        <Route path="house" element={<House/>} />
      </Routes>
    </BrowserRouter>

    /* <navigationContext.Provider value={nav}>
      <Banner>Providing houses all over the world</Banner>
      <ComponentPicker currentNavLocation={nav.current} />
    </navigationContext.Provider> */
      /* {selectedHouse ? (<House house={selectedHouse} />)
      : (<HouseList selectHouse={setSelectedHouseWrapper} />)} */
  )
}

export default App
