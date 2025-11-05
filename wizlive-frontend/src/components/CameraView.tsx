import React, { useEffect, useRef, useState } from "react";

const CameraView: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    getStream();
  }, []);
  const getStream = async () => {
    try {
      const videoOut = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = videoOut;
      }
    } catch (e: any) {
      console.log(e);
      //   if (videoRef.current) {
      //     videoRef.current.src = "https://www.w3schools.com/html/mov_bbb.mp4";
      //     videoRef.current.muted = true;
      //     videoRef.current.play();
      //     // videoRef.current.muted = false;
      //   }
      //   alert(e.message);
    }
  };

  return <video autoPlay loop ref={videoRef}></video>;
};

export default CameraView;
