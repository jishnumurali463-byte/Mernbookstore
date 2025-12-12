import React from 'react'
import { FaPowerOff } from 'react-icons/fa'



function AdminHeader() {
  return (
    <>
    {/* header upper part */}
<div className='flex justify-between items-center p-3 md:px-20'>
  {/* logo with titlw */}
  <div className="flex items-center">
    <img width={'80px'} height={'80px'} src="https://static.vecteezy.com/system/resources/thumbnails/069/648/408/small/a-stack-of-books-with-an-open-one-on-top-illuminated-by-dramatic-lighting-against-a-dark-background-photo.jpg" alt="logo" />
    <p className="font-bold text-2xl">BOOKSTORE</p>
  </div>
  {/* logout */}
  <div>
    <button className='bg-black px-3 py-2 border rounded text-white flex items-center hover:bg-white hover:text-black'><FaPowerOff className='me-2'/> LOG OUT</button>
  </div>
</div>
{/* header lower part */}
<div className="bg-black p-2">
  <marquee><p className="text-white">Welcome, Admin! You're all set to manage and monitor the system. Let's get into work!</p></marquee>
</div>
    </>
  )
}

export default AdminHeader