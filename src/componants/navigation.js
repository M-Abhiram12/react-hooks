import React from "react";
import {Outlet, Link } from "react-router-dom";

const Menu = () => {
 return(
   <>
   <div className="container-flid ">
   <nav className="navbar navbar-expand-md bg-primary navbar-primary px-4 bg-dark">
 
  <Link to="/" className="navbar-brand text-white header_heading" href="#">React-hooks</Link>

 
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#collapsibleNavbar">
    <span className="navbar-toggler-icon"></span>
  </button>

  
  <div className="collapse navbar-collapse navbar_short" >
    <ul className="navbar-nav">
      <li className="nav-item">
        <Link to="/UseState" className="nav-link text-white" href="#">Use State</Link>
      </li>
      <li className="nav-item">
        <Link to="/UseEffect" className="nav-link text-white" href="#">Use Effect</Link>
      </li>
      <li className="nav-item">
        <Link to="/UseCallback" className="nav-link text-white" href="#">Use Callback</Link>
      </li>
      <li className="nav-item">
        <Link to="/UseRef" className="nav-link text-white" href="#">Use Ref</Link>
      </li>
      <li className="nav-item">
        <Link to="/UseContext" className="nav-link text-white" href="#">Use Context</Link>
      </li>
      <li className="nav-item">
        <Link to="/UseReducer" className="nav-link text-white" href="#">Use Reducer</Link>
      </li>
      <li className="nav-item">
        <Link to="/UseMemo" className="nav-link text-white" href="#">Use Memo</Link>
      </li>
      <li className="nav-item">
        <Link to="/SearchFilter" className="nav-link text-white" href="#">Search</Link>
      </li>
    </ul>
  </div>
</nav>
</div>
<Outlet />
   </>
 )
}
export default Menu;