import React, { useCallback, useState } from "react";
import { List } from "./List";
const UseCallback = () => {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(true);

  const theme = {
    backgroundColor: !dark ? "#fff" : "#ccc",
    color: !dark ? "#fff" : "black",
  };
  const getItems = useCallback(() => {
    return [number];
  }, [number]);

  return (
    <>

     <div className="p-4 useState_hook">
        <h2 className="p-1">useCallback Hook</h2>
        <ul>
          <li>The useCallback hook is for memorize the previous function</li>
          <li>useCallback remembers a function so it won’t be created again every time the component renders.</li>
          <li>Here we are import useCallback hook from the react at the top of the file</li>
        </ul>
        <h3 className="py-2">Usage:-</h3>
        <ul>
          <li> A single function is used many times in the component </li>
          <li> we can the code where it is required</li>
        </ul>
        <h3 className="py-2">code:-</h3>
        <div className="useState_image">
          <img className="w-100 d-sm-block d-md-block d-lg-none " src="../useCallback.png" alt="useState"></img>
          <img className="w-75 d-sm-none d-md-none d-lg-block" src="../useCallback.png" alt="useState"></img>
        </div>
      </div>
       <div className="ms-5">
        <h3>For More understanding click here</h3>
        <a href="https://www.w3schools.com/react/showreact.asp?filename=demo_react_usecallback_with" target="_blank">
          <button className="trythis_btn">Click Here</button>
        </a>
      </div>
      {/* <div className="fluid-container px-4 py-5" style={theme}>
        <h4>UseCallback</h4>
        <input
          type="number"
          className="form-control"
          onChange={(e) => setNumber(parseInt(e.target.value))}
        />
        <button
          className="btn btn-dark w-100"
          onClick={() => setDark((prev) => !prev)}
        >
          ThemeChange
        </button>
        <List getItems={getItems} />
      </div> */}
    </>
  );
};

export default UseCallback;
