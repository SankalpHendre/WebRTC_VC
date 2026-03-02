import React from 'react'
import './LocalVideo.css';
import ReactPlayer from 'react-player';
const LocalVideo = ({ name = "You", mode = "full", videoOn, myStream }) => {
  return (
    <div className={`local-video-container ${mode === "mini" ? "mini-local-video" : ""} ${!videoOn ? "video-off" : ""}`}>
      <video autoPlay playsInline width="100%" height="100%" style={{objectFit: "cover"}} ref={myStream} />
      <div className={`video-name-container ${mode === "mini" ? "mini-video-name" : ""}`}>
        <p>{name}</p>
      </div>
    </div>
  );
};


export default LocalVideo;