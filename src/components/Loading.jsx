import React from 'react'
import { Slab } from 'react-loading-indicators'
// import {RotateSpinner} from "react-spinners"

const Loading = () => {
  return (
    <div className='w-full h-50 flex justify-center items-center'>
      <Slab color="#853953" size="large" text="Loading..." textColor="" />

    </div>
  )
}

export default Loading