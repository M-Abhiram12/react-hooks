import React, { useEffect, useState } from "react";

const SearchFilter = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const Fetch = async () => {
    const apidata = `https://jsonplaceholder.typicode.com/users`;
    const response = await fetch(apidata);
    setData(await response.json());
    console.log(data);
  };
  useEffect(() => {
    Fetch();
    // eslint-disable-next-line
  }, []);

  const ListItems = data
    .filter((ele) => ele.name.toLowerCase().includes(search))
    .map((item, index) => {
      return (
        <> {search !== "" ? <div key={item.id}>{item.name}</div> : <></>}</>
      );
    });

  return (
    <>
      <div className="fluid-container px-4 py-5">
        <h4>UseState</h4>
        <div className="row">
          <div className="col">
            <input
              type="text"
              className="w-100"
              id="search"
              placeholder="Search"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="row">
          <div className="col">{ListItems}</div>
        </div>
      </div>
    </>
  );
};

export default SearchFilter;
