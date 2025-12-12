import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaUser, FaBars } from 'react-icons/fa6'
import { useState } from "react";

function Header() {

const [listStatus,setListStatus] = useState(false)

const menuBtnClick=()=>{
   setListStatus(!listStatus)
}

  return (
    <>
    {/* upper part - title and login */}
   <div className='grid grid-cols-3 p-2'>
  {/* logo with title */}
    <div className="flex items-center">
        <img width={'70px'} height={'100px'} src="https://static.vecteezy.com/system/resources/thumbnails/069/648/408/small/a-stack-of-books-with-an-open-one-on-top-illuminated-by-dramatic-lighting-against-a-dark-background-photo.jpg" alt="logo" />
        <h1 className="text-2x1 font-bold ms-1 md:hidden">BOOKSTORE</h1>

    </div>
    {/* title */}
    <div className="md:flex justify-center items-center hidden">
       <h1 className="text-3xl font-bold">BOOK STORE</h1>


    </div>
    {/* login */}
    <div className="md:flex justify-end items-center hidden">
        {/* insta,facebook,twitter */}
        <FaInstagram/>
         <FaFacebook className='mx-2'/>
          <FaTwitter/>
          <Link to={'/login'} className='ms-4 border rounded py-1 px-2 hover:bg-black hover:text-white flex items-center '><FaUser className='me-1'/>Login</Link>

    </div>

   </div>
   {/* lower part - links & menu + login btn */}
   <nav className='w-full p-2 bg-black text-white md:flex justify-center items-center'>

  {/* div - menu bar & login btn in mobile screen */}
  <div className="flex justify-between items-center text-2xl md:hidden">

    {/* menu bar btn */}
    <button onClick={menuBtnClick} className='cursor-pointer '>
      <FaBars />
    </button>

    {/* login link */}
    <Link 
      to={'/login'} 
      className='ms-4 border rounded px-2 py-1 hover:bg-white hover:text-black flex items-center'
    >
      <FaUser className='me-1' /> 
      Login
    </Link>

  </div>

  {/* ul - links */}
  <ul className={listStatus?"flex flex-col":  "md:flex justify-center items-center hidden"}>
    <li className='md:mx-4 mt-3 md:mt-0'><Link to={'/'} className='md:mx-4'>HOME</Link></li>
    <li className='md:mx-4 mt-3 md:mt-0' ><Link to={'/books'} className='md:mx-4'>BOOKS</Link></li>
    <li className='md:mx-4 mt-3 md:mt-0'> <Link to={'/contact'} className='md:mx-4'>CONTACT</Link></li>
  </ul>

</nav>

    </>
  )
}

export default Header

