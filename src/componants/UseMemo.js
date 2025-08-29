import React, { useState, useMemo, useEffect } from "react";

const UseMemo = () => {

    const [number, setNumber] = useState(0);
    const [dark, setDark] = useState(false);
    const doubleNumber = useMemo(() => {
       return slowFunction(number)
    }, [number]);

    const themeStyles = useMemo(() => {
    return {
        backgrounColor: dark ? 'balck' : 'white',
        color: dark ? 'white' : 'black'
     }
     }, [dark])
    useEffect(() => {
       console.log('theme changed');
    }, [themeStyles])

    return(
        <>
        <div className="fluid-container px-4 py-5">
        <h4>Use Memo</h4> 
        <div className="row">
        <input type="number" className="form-control" value={number} onChange={e => setNumber(parseInt(e.target.value))} />
        <button className="btn btn-dark" onClick={() => setDark(prevState => !prevState)}>Change theme</button>
        <p style={{themeStyles}}><span>{doubleNumber}</span></p>
        </div>
        </div>
        </>
    )
}

function slowFunction(number) {
    //console.log('calling slow function');
   for(let i=0; i<=1000000000; i++ ){}
   return number*2;
}

export default UseMemo;