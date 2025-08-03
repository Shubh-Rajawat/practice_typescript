import Button from "@/components/button";
import { LanguageContext } from "@/context/LanguageContext";
import toastMessage from "@/utils/common/toastMessage";
import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  connect,
  createLocalVideoTrack,
  Room,
  LocalVideoTrack,
  RemoteVideoTrack,
} from "twilio-video";
import "./styles.css";
import Navbar from "@/components/navbar";
import { SigningWorkflowPanel } from "@/components/Modal/SigningModal";

const VideoCall: React.FC = () => {
  const { roomId, name } = useParams<{ roomId: string; name: string }>();
  const [room, setRoom] = useState<Room | null>(null);
  const localVideoRef = useRef<HTMLDivElement | null>(null);
  const remoteVideoRef = useRef<HTMLDivElement | null>(null);
  const [isJoining, setJoining] = useState(false);
  const [error, setError] = useState({});
  const [token, setToken] = useState(false);
  const { translation } = useContext(LanguageContext);
  const [shareModal, setOpenShareModal] = useState(false);
  const navigate = useNavigate();

  const generateToken = async () => {
    try {
      setJoining(true);
      const response = await fetch(
        "https://twilio-video-call-22e1.vercel.app/token",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ identity: roomId }), // Pass roomId as identity
        }
      );

      if (!response.ok) {
        const message = "Failed to fetch token, may be a network issue";
        throw new Error(message);
      }

      const data = await response.json();
      const token = data.accessToken;

      setToken(token);

      setJoining(false);

      navigate(`/video/secure/${roomId}/${name}/${token}`);
    } catch (error) {
      console.error("Error joining room:", error);

      toastMessage("success", "Error joining room:" + JSON.stringify(error));
    }
  };

  const initLocalVideo = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        console.log("getUserMedia is supported");
        const localTrack = await createLocalVideoTrack();
        if (localVideoRef.current) {
          localVideoRef.current.appendChild(localTrack.attach());
        }
      } catch (error) {
        console.error("Error accessing local video:", error);
        toastMessage(
          "error",
          "Error accessing local video:" + JSON.stringify(error)
        );
      }
    } else {
      console.error("getUserMedia is not supported in this browser.");
      let message =
        "Your browser does not support video calls. Please use Chrome, Firefox, Safari, or Edge.";
      alert(message);

      toastMessage("error", message);
    }
  };

  useEffect(() => {
    // Initialize local video on component mount
    initLocalVideo();

    return () => {
      // Clean up video elements when component unmounts
      if (localVideoRef.current) {
        localVideoRef.current.innerHTML = ""; // Clear video on unmount
      }
    };
  }, []);

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        height: 'calc(100vh - 60px)',
        overflow: 'hidden'
      }}>
        {/* Video Section - 50% width */}
        <div style={{ 
          flex: '0 0 50%', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center', 
          background: '#f7f9fb',
          padding: '20px',
          minHeight: 0
        }}>
          <div className="video-waiting" style={{ 
            width: '100%', 
            height: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            maxHeight: 'calc(100vh - 140px)'
          }}>
            <div ref={localVideoRef} className="video" style={{ 
              width: '100%', 
              height: '100%',
              maxHeight: '100%',
              objectFit: 'contain'
            }} />
          </div>
          <div style={{ marginTop: 24, flexShrink: 0 }}>
            <Button
              onClick={() => generateToken()}
              size="lg"
              text={translation.join}
              loading={isJoining}
            />
            <Button
              onClick={() => setOpenShareModal(true)}
              size="lg"
              text={translation.share_meeting_link}
              appearance="default"
              styles={{ marginLeft: 16 }}
            />
          </div>
        </div>
        
        {/* Workflow Panel - 50% width */}
        <div style={{ 
          flex: '0 0 50%', 
          background: '#fff', 
          borderLeft: '1px solid #e9ecef', 
          boxShadow: '0 0 12px rgba(0,0,0,0.04)', 
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          minWidth: 0
        }}>
          <SigningWorkflowPanel />
        </div>
      </div>
    </div>
  );
};

export default VideoCall;
