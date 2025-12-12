import React from 'react'

function Purchase() {
  return (
   <div className='p-10 my-20 mx-5 shadow rounded'>
  {/* book div duplicate */}
  <div className="bg-gray-200 p-5 rounded">
    <div className="md:grid grid-cols-[3fr_1fr]">
      <div>
        <h2 className="text-2xl">Title</h2>
        <h3 className="text-xl">Author</h3>
        <h4 className="text-lg text-red-500">$ 400</h4>
        <p className="text-justify">Abstract</p>
        <div className="flex mt-5">
          {/* purchase */}
  <img width={'160px'} height={'160px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_sC1ezNvuRPQvsL-A_Xe7_iJ8Jn_lmr9H-A&s" alt="pending" />

</div>
</div>
<div className='px-4 mt-4 md:mt-0'g>
  <img className="w-50" src="https://www.hup.harvard.edu/img/feeds/jackets/9780674724730.png?fm=jpg&q=80&fit=max&w=630" alt="book" />
 
</div>
        
    </div>
  </div>
    </div>
  )
}

export default Purchase