import React, { useState } from "react";

const UseState = () => {
  const [object, setObject] = useState(0);
  function increment() {
    setObject((prev) => prev + 1);
  }
  function decrement() {
    setObject((prev) => prev - 1);
  }

  return (
    <>
      <div className="fluid-container px-4 py-5">

        <div>
        <h2 className="p-1">useState Hook</h2>
        <ul>
          <li>The useState hook is to declare intital value and for update the intial</li>
          <li>It is for state managment</li>
          <li>Here we are import useState hook from the react at the top of the file</li>
        </ul>
        <h3 className="py-2">syntax:-</h3>
        <h5>const[state,useState] = useState('Abhiram')</h5>
        <ul>
          <li>Here the intial value is "Abhiram" (string).</li>
          <li>we can access intial value by using the key  "state"</li>
          <li>we can update the state by using "useState" function</li>
        </ul>
        <h3 className="py-2">code:-</h3>
        <div className="useState_image">
          <img className="w-100 d-sm-block d-md-block d-lg-none " src="../useStateEx.png" alt="useState"></img>
          <img className="w-75 d-sm-none d-md-none d-lg-block" src="../useStateEx.png" alt="useState"></img>
        </div>
          <h3>For More understanding click here</h3>
          <a href="https://www.w3schools.com/react/showreact.asp?filename=demo_react_usestate_multiple" target="_blank">
            <button className="trythis_btn">Click Here</button>
          </a><div className="p-4 useState_hook">
      </div>
        </div>

        {/* <div className="row px-4">
          <div className="col">
            <button className="btn btn-primary" onClick={increment}> + </button>
            <span className="px-5 display-3">{object}</span>
            <button className="btn btn-primary mx-1" onClick={decrement}> - </button>
          </div>
        </div> */}
      </div>
    </>
  );
};

export default UseState;
