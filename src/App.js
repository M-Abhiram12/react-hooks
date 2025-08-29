import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Menu from "./componants/navigation";
import Home from "./componants/home";
import UseEffect from "./componants/UseEffect";
import UseState from "./componants/UseState";
import UseMemo from "./componants/UseMemo";
import UseCallback from "./componants/UseCallback";
import UseContext from "./componants/UseContext";
import UseRef from "./componants/UseRef";
import UseReducer from "./componants/UseReducer";
import SearchFilter from "./componants/searchFilter";

function App() {
  return (
    <React.Fragment>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Menu />}>
            <Route index element={<Home />} />
            <Route path="UseState" element={<UseState />} />
            <Route path="UseEffect" element={<UseEffect />} />
            <Route path="UseMemo" element={<UseMemo />} />
            <Route path="UseRef" element={<UseRef />} />
            <Route path="UseContext" element={<UseContext />} />
            <Route path="UseReducer" element={<UseReducer />} />
            <Route path="UseCallback" element={<UseCallback />} />
            <Route path="SearchFilter" element={<SearchFilter />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </React.Fragment>
  );
}

export default App;
