import React from 'react'
import './ContactUs.css'

function ContactUs() {
  return (
    <div className='contactus-bg'>
      <h1>Contact Us</h1>
      <p>We'd love to hear from you!</p>
      <p>Whether you have questions, feedback, suggestions, or simply want to connect, feel free to reach out. Your thoughts help us improve and create better content for our readers.</p>

        <h2>Get in Touch</h2>
        <p className='subp'><i className="fa-regular fa-envelope"></i> Email: contact@miniblogapp.com </p>
        <p className='subp'><i className="fa-solid fa-phone"></i>Phone: +1 (123) 456-7890</p>
        <p className='subp'><i className="fa-solid fa-globe"></i>Website: www.miniblogapp.com </p>

        <h2>Office Hours</h2>
        <p className='subp'>Monday – Friday: 9:00 AM – 6:00 PM</p>
        <p className='subp'>Saturday – Sunday: Closed</p>
        
        <h2>Send Us a Message</h2>
        <p>If you have any inquiries about our blog posts, technical content, or future topics you'd like to see, don't hesitate to contact us. We'll do our best to respond as soon as possible.</p>
        <p>Thank you for visiting Mini Blog App!</p>

    </div>
  )
}

export default ContactUs
