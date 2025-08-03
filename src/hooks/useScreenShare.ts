import toastMessage from "@/utils/common/toastMessage";
import { useEffect, useRef, useState } from "react";
import { LocalVideoTrack } from "twilio-video";

const useScreenShare = () => {
  const [isSharing, setIsSharing] = useState(false);
  const [screenTrack, setScreenTrack] = useState<LocalVideoTrack | null>(null);
  const videoRef = useRef<HTMLDivElement | null>(null);

  const startScreenShare = async () => {
    if (isSharing) return; // Prevent starting a new screen share if already sharing

    try {
      // Request screen sharing permission
      const mediaStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
      });

      const track = mediaStream.getTracks()[0];

      if (track) {
        const localVideoTrack = new LocalVideoTrack(track);
        setScreenTrack(localVideoTrack);
        setIsSharing(true);

        // Attach the track to the video ref
        if (videoRef.current) {
          videoRef.current.appendChild(localVideoTrack.attach());
        }

        // Handle track end event (when the user stops sharing)
        track.addEventListener("ended", stopScreenShare);
      }
    } catch (error) {
      console.error("Error starting screen share:", error);
      toastMessage(
        "error",
        "Error starting screen share: " + JSON.stringify(error)
      );
    }
  };

  const stopScreenShare = () => {
    if (screenTrack) {
      screenTrack.stop(); // Stop the track
      setScreenTrack(null); // Clear the track
      setIsSharing(false); // Update sharing status

      if (videoRef.current) {
        videoRef.current.innerHTML = ""; // Clear the video ref
      }
    }
  };

  useEffect(() => {
    // Clean up when component unmounts
    return () => {
      stopScreenShare();
    };
  }, []);

  return {
    isSharing,
    startScreenShare,
    stopScreenShare,
    videoRef,
  };
};

export default useScreenShare;
