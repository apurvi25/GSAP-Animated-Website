import React from 'react'

const Video = ({className=''}) => {
  return (
    <div className='w-full h-full'>
        <video className={`w-full h-full object-cover ${className}`}
        autoPlay loop muted playsInline src='./69496b2d.mp4'></video>
    </div>
  )
}

export default Video