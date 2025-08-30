import React, { useEffect } from "react";

const Home = () => {
  const data = [
    { id: 1, name: "abhi", skill: "React", salary: 70000 },
    { id: 2, name: "Prasanna", skill: "React", salary: 70000 },
    { id: 3, name: "Balaji", skill: "React", salary: 70000 },
    { id: 4, name: "Harish", skill: "React", salary: 70000 },
    { id: 5, name: "jahnavi", skill: "FullStack", salary: 90000 },
    { id: 6, name: "jahnavi2", skill: "FullStack", salary: 90000 },
  ];

  let updatedArr = data.filter((item) => {
    if (item.skill === "React") {
      return item;
    }
  });

  return (
    <>
      <div className="fluid-container px-4 py-5">
        <div className="container text-center">
          {updatedArr?.map((item, index) => {
            return (
              <div
                className="row"
                key={index}
                style={{ backgroundColor: "#ccc", border: "1px solid #000" }}
              >
                <div className="col">{item.name}</div>
                <div className="col">{item.skill}</div>
                <div className="col">{item.salary}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Home;
