import React from 'react'
import err from "./assets/error.svg"
import dicor from "./assets/bgDicor.png"
function ERROR() {
  return (
    <div className='flex justify-center items-center w-[100%] h-[100vh] bg-[#030303]'>
        <img src={dicor} className='absolute left-[50px] w-[820px]'  alt="" />
        <img src={err} alt=""width={600}   /></div>

  )
}

export default ERROR