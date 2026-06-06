import React from 'react'
import './About.css'

function About() {
  return (
    <div className='about-bg'>
      <h1>About Mini Blog App</h1>
      <p>Welcome to Mini Blog App!</p>
      <p>This application is a simple blogging platform built with React and React Router. It demonstrates how to create multiple pages, navigate between routes, and display dynamic content using URL parameters.</p>
      <p>On the Home page, you'll find a collection of blog posts covering various web development topics. Clicking on any post takes you to a dedicated page where you can read the full article.</p>
      <p>This project was created as a learning exercise to explore React concepts such as component-based architecture, routing, dynamic routes, and state management.</p>
      <p>Thank you for visiting, and happy learning!</p>
    </div>
  )
}

export default About

