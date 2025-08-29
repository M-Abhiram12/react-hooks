import React, { useEffect, useState } from "react";

const UseEffect = () => {
  const [state, setState] = useState("users");
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/${state}`)
      .then((response) => response.json())
      .then((json) => setData(json));
  }, [state]);

  return (
    <>
      <div className="p-4 useState_hook">
        <h2 className="p-1">useEffect Hook</h2>
        <ul>
          <li>The useEffect Hook allows you to perform side effects in your components.</li>
          <li>Some examples of side effects are: fetching data, directly updating the DOM, and timers.</li>
          <li>Here we are import useEffect hook from the react at the top of the file</li>
        </ul>
        <h3 className="py-2">Usage:-</h3>

        <ul>
          <li>Here the data will fetch directly</li>
          <li>we can add side effects </li>
        </ul>
        <h3 className="py-2">code:-</h3>
        <div className="useState_image">
          <img className="w-100 d-sm-block d-md-block d-lg-none " src="../useEffect.png" alt="useState"></img>
          <img className="w-75 d-sm-none d-md-none d-lg-block" src="../useEffect.png" alt="useState"></img>
        </div>
      </div>

      <div className="ms-5">
        <h3>For More understanding click here</h3>
        <a href="https://www.w3schools.com/react/showreact.asp?filename=demo_react_useeffect_settimeout3" target="_blank">
          <button className="trythis_btn">Click Here</button>
        </a>
      </div>
      {/* <div className="fluid-container px-4 py-5">
        <div className="mt-3">
          <button
            className="btn btn-primary ml-0 mx-2"
            onClick={(e) => setState("users")}
          >
            Users
          </button>
          <button
            className="btn btn-primary mr-2"
            onClick={(e) => setState("comments")}
          >
            comments
          </button>
          <button
            className="btn btn-primary mx-2"
            onClick={(e) => setState("posts")}
          >
            posts
          </button>
        </div>
        <h4 className="pl-2">{state}</h4>

        <div className="container">
          {data?.map((item, index) => {
            return (
              <div key={index} className="row">
                <div className="col p-2">{item.name ? item.name : item.id}</div>
                <div className="col p-2">
                  {item.email ? item.email : item.title}
                </div>
              </div>
            );
          })}
        </div>
      </div> */}
    </>
  );
};

export default UseEffect;


