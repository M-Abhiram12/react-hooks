import React, { useEffect, useState } from "react";

export const List = ({ getItems }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getItems());
    console.log("setting Items");
  }, [getItems]);

  return items.map((item) => <div key={item}>{item ? item : ""}</div>);
};
