import React from 'react'
import { Link } from 'react-router-dom'


const Course = () => {
  return (
    <div>
      <div>
        <Link className='text-xl font-semibold' to='/coursesdetail'>CoureseDetail</Link>
      </div>
      <h1>Get rich me</h1>
    </div>
  )
}

export default Course
