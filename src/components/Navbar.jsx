import React from 'react';
import { NavLink } from 'react-router';
import Logo from './logo';
import useAuth from '../hooks/useAuth';

 

const Navbar = () => {
  const {user, logOut} = useAuth();
const handleLogOut = ()=> {
  logOut()
  .then()
  .catch(err => {
    console.log(err)
  })
}

   const links = <>
  <li><NavLink className={({isActive})=>
  isActive ? 'bg-primary font-semibold' : ''} to='/'>Home</NavLink></li>
  <li><NavLink className={({isActive})=>
  isActive ? 'bg-primary font-semibold' : ''} to='/services'>Services</NavLink></li>
  <li><NavLink className={({isActive})=>
  isActive ? 'bg-primary font-semibold' : ''} to='/register'>Register</NavLink></li>
  <li><NavLink className={({isActive})=>
  isActive ? 'bg-primary font-semibold' : ''} to='/send-parcel'>Send parcel</NavLink></li>
  <li><NavLink className={({isActive})=>
  isActive ? 'bg-primary font-semibold' : ''} to='/coverage'>Coverage</NavLink></li>
  </>

    return (
       <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
      {links}
      </ul>
    </div>
   <Logo></Logo>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
{links}
    </ul>
  </div>
  <div className="navbar-end">
    {
      user ? <li onClick={handleLogOut} className='btn btn-outline'><NavLink>Log out</NavLink></li> : <li className='btn'><NavLink to='/login'>Login</NavLink></li>
    }
    <li className='btn btn-primary ml-4 text-black'><NavLink className={({isActive})=>
  isActive ? 'bg-primary font-semibold' : ''} to='/rider'>Be a Rider</NavLink></li>
  </div>

</div>
    );
};

export default Navbar;