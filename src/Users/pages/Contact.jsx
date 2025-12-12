import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaLocationDot, FaPhone, FaEnvelope,FaPaperPlane } from "react-icons/fa6";

function Contact() {
  return (
    <>
      <Header />

      <div className='md:px-40 p-5'>
        <div className="text-center my-5">
          <h1 className="text-3xl font-bold mb-5">Contact Us</h1>
          <p>We'd love to hear from you!</p>
        </div>

        <p>
          Whether you have a question about a book, need help with an order, want to know more about our services, 
          or simply want to connect with us — we’re here to help!  
          Our team is passionate about books and committed to making your reading experience enjoyable and effortless.
        </p>

        <p className="mt-3">
          Feel free to reach out to us using the details below or fill out the contact form.
          We'll get back to you as soon as possible.
        </p>
      </div>

      {/* Contact details */}
      <div className="md:flex justify-evenly items-center my-10">



        {/* Address */}
        <div className="flex items-center w-75 md:mt-0 mt-5">
          <div 
            style={{ width: '50px', height: '50px', borderRadius: '50%' }} 
            className="flex justify-center items-center bg-gray-200 me-3"
          >
            <FaLocationDot />
          </div>
          <p>123 Main Street, Apt 4B, Anytown, CA 91234</p>
        </div>

        {/* Phone */}
        <div className="flex items-center w-75 md:mt-0 mt-5">
          <div 
            style={{ width: '50px', height: '50px', borderRadius: '50%' }} 
            className="flex justify-center items-center bg-gray-200 me-3"
          >
            <FaPhone />
          </div>
          <p>+91 9876543210</p>
        </div>

        {/* Email */}
        <div className="flex items-center w-75 md:mt-0 mt-5">
          <div 
            style={{ width: '50px', height: '50px', borderRadius: '50%' }} 
            className="flex justify-center items-center bg-gray-200 me-3"
          >
            <FaEnvelope  />
          </div>
          <p>contact@bookstore.com</p>
        </div>
        
        
      </div>
      <div className="md:grid grid-cols-2 gap-10 md:px-30 mt-5 md:mt-0">
          {/* form */}
          <div className="bg-gray-200 p-5 mb-3">
  <h1 className="text-xl text-center">Send me Message</h1>
  <div className="my-3">
    <input placeholder='Name' type="text" className="bg-white p-2 w-full rounded" />
  </div>
  <div className="my-3">
    <input placeholder='E Mail' type="text" className="bg-white p-2 w-full rounded" />
  </div>
  <div className="my-3">
    <textarea placeholder='Message' type="text" className="bg-white p-2 w-full rounded" />
  </div>
  <div className="mt-5 w-full md:mt-0">
    <button className="bg-black w-full text-white flex justify-center items-center">
      Send
      <FaPaperPlane className='ms-2' />
    </button>
  </div>
</div>
          {/* map */}
          <div className="mt-5 w-full mb-3 md:mt-0">
  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15753.552210699725!2d76.75518504433967!3d9.209543153745138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b061477e243f9ff%3A0x1590dac972d3efa8!2sChandanappally%2C%20Kerala!5e0!3m2!1sen!2sin!4v1764692577231!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" 
          width="100%" height="400px" style={{border: '0'}} allowFullScreen="" 
          loading="lazy" referrerPolicy="no-referrer-when-downgrade">
  </iframe>
</div>


        </div>
       
      <Footer />
    </>
  )
}

export default Contact
