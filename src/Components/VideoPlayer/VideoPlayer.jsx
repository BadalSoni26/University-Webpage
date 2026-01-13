import React from 'react'
//import './PlayerVideo.css'
import video from '../../assets/video.mp4'

const VideoPlayer = () => {
  return (
    <div className='video-player'>
        <video src={video}></video>
    </div>
  )
}

export default VideoPlayer
