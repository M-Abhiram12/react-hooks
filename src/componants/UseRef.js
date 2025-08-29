import React, { useEffect, useRef, useState } from "react";

const UseRef = () => {
  const [name, setName] = useState("");
  const [userId, setUserId] = useState(null);
  const inputref = useRef();

  useEffect(() => {
    inputref.current.focus();
  }, []);

  let payload = {
    username: name,
    skils: [],
    id: userId,
  };

  const getId = (id) => {
    setUserId(id);
    console.log("payload is", payload);
  };

  return (
    <>
      <div className="fluid-container px-4 py-5">
        <h2 className="p-1">useRef Hook</h2>
        <ul>
          <li>The useRef Hook allows you to persist values between renders.</li>
          <li>useRef gives you a way to directly access and interact with DOM elements in React.</li>
          <li>It does this without re-rendering the component.</li>
        </ul>
       
        <ul>
          <li>Here we can directly access the dom elements</li>
          <li>we can apply effects to the Dom elements</li>
        </ul>
        <h3 className="py-2">code:-</h3>
        <div className="useState_image">
          <img className="w-100 d-sm-block d-md-block d-lg-none " src="../useRef.png" alt="useState"></img>
          <img className="w-75 d-sm-none d-md-none d-lg-block" src="../useRef.png" alt="useState"></img>
          </div>
          <input
            ref={inputref}
            type="text"
            className="form-control"
            name="abhiram"
            id="1"
            onChange={(e) => {
              setName(e.target.value);
              getId(e.target.id);
              //  setUserId(e.target.id);
            }}
          />
          <p>Entered Name is : {name}</p>
          <button onClick={getId}>get Payload</button>
        </div>
    </>
  );
};

export default UseRef;
