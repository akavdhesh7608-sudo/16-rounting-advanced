import React from 'react'
import { useParams } from 'react-router-dom'

const CoureseDetail = () => {

const Params = useParams()


  return (
    <div>
    <h1>  { Params.courseid} Course Details</h1>
    </div>
  )
}

export default CoureseDetail
