import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  connect,
  createLocalVideoTrack,
  Room,
  LocalVideoTrack,
  RemoteVideoTrack,
} from "twilio-video";
import { LanguageContext } from "@/context/LanguageContext";
import toastMessage from "@/utils/common/toastMessage";
import Loading from "@/components/loader";
import "./styles.css";
import {
  ButtonToolbar,
  Dropdown,
  IconButton,
  Stack,
  Drawer,
  Badge,
} from "rsuite";
import Icon from "@/components/icon";
import useScreenShare from "@/hooks/useScreenShare";
import StackItem from "rsuite/esm/Stack/StackItem";
import ServiceInfo from "./info";
import SigningModal from "@/components/Modal/SigningModal"; // Import the SigningModal component

const MyRoom: React.FC = () => {
  const { roomId, name, token } = useParams<{
    roomId: string;
    name: string;
    token: string;
  }>();
  const [room, setRoom] = useState<Room | null>(null);
  const localVideoRef = useRef<HTMLDivElement | null>(null);
  const remoteVideoRef = useRef<HTMLDivElement | null>(null);
  const [isJoining, setJoining] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { isSharing, startScreenShare, stopScreenShare } = useScreenShare();
  const [openInfo, setOpenInfo] = useState(false);
  const [isSigningModalOpen, setIsSigningModalOpen] = useState(false);

  const joinRoom = async () => {
    try {
      if (!token) {
        console.error("Token is missing.");
        return navigate(-1);
      }
      setJoining(true);

      console.log(
        `Attempting to connect to room: ${roomId} with token: ${token}`
      );

      // Connect to Twilio Video room
      const room = await connect(token, { name: roomId });

      // Display local video track
      room.localParticipant.videoTracks.forEach((publication) => {
        const track = publication.track as LocalVideoTrack;
        if (track && localVideoRef.current) {
          localVideoRef.current.appendChild(track.attach());
          console.log("Local video track attached.");
        }
      });

      // Handle remote participants
      room.on("participantConnected", (participant) => {
        console.log(`Participant "${participant.identity}" connected.`);
        participant.tracks.forEach((publication) => {
          const track = publication.track as RemoteVideoTrack;
          if (track && remoteVideoRef.current) {
            remoteVideoRef.current.appendChild(track.attach());
            console.log("Remote video track attached.");
          }
        });

        participant.on("trackSubscribed", (track: RemoteVideoTrack) => {
          if (track && remoteVideoRef.current) {
            remoteVideoRef.current.appendChild(track.attach());
            console.log("Subscribed to remote video track.");
          }
        });
      });

      room.on("participantDisconnected", (participant) => {
        console.log(`Participant "${participant.identity}" disconnected.`);
      });

      setRoom(room);
      setJoining(false);
      setIsJoined(true);

      toastMessage("success", `${name} joined`);
    } catch (error) {
      console.error("Error joining room:", error);
      leaveRoom();
      // toastMessage("error", "Error joining room: " + JSON.stringify(error));
    }
  };

  const initLocalVideo = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        console.log("Getting user media...");
        const localTrack = await createLocalVideoTrack();
        console.log("Local video track created:", localTrack);

        if (localVideoRef.current) {
          console.log("Attaching local video to DOM...");
          localVideoRef.current.appendChild(localTrack.attach());
        }
      } catch (error) {
        console.error("Error accessing local video:", error);
        toastMessage("error", `Error accessing local video: ${error}`);
      }
    } else {
      const message =
        "Your browser does not support video calls. Please use Chrome, Firefox, Safari, or Edge.";
      console.error(message);
      toastMessage("error", message);
      alert(message);
    }
  };

  useEffect(() => {
    // Ensure local video is initialized
    initLocalVideo();
  }, []);

  useEffect(() => {
    if (isJoined) return; // Prevent re-joining if already joined
    joinRoom();
  }, [isJoined, token]);

  const leaveRoom = () => {
    if (room) {
      // Stop all local tracks
      room.localParticipant.tracks.forEach(publication => {
        const track = publication.track;
        if (track) {
          track.stop();
          const attachedElements = track.detach();
          attachedElements.forEach(element => element.remove());
        }
      });
  
      // Stop local video track specifically (in case it's not caught above)
      const videoElements = localVideoRef.current?.getElementsByTagName('video') || [];
      Array.from(videoElements).forEach(element => {
        const stream = element.srcObject as MediaStream;
        if (stream) {
          stream.getTracks().forEach(track => {
            track.stop();
          });
        }
        element.remove();
      });
  
      // Disconnect from the room
      room.disconnect();
      setRoom(null);
      setIsJoined(false);
      
      toastMessage("info", `${name} has left`);
      navigate(`/dashboard/documents`);
    }
  
  };
  useEffect(() => {
    return () => {
      // Cleanup when component unmounts
      if (room) {
        room.localParticipant.tracks.forEach(publication => {
          const track = publication.track;
          if (track) {
            track.stop();
            const attachedElements = track.detach();
            attachedElements.forEach(element => element.remove());
          }
        });
        room.disconnect();
      }
    };
  }, [room]);

  if (isJoining) return <Loading isFullScreen />;

  if (isJoined) {
    return (
      <>
        <div className="my-room-container">
          <div className="top-video-nav">
            <Stack>
              <StackItem grow={1}></StackItem>
              <StackItem>
                <ButtonToolbar>
                  <Badge>
                    <IconButton
                      icon={<Icon name="info" />}
                      circle
                      onClick={() => setOpenInfo(true)}
                    />
                  </Badge>
                </ButtonToolbar>
              </StackItem>
            </Stack>
          </div>
          <div className="joined-room">
            <div ref={remoteVideoRef} className="video-video" />
            <div ref={localVideoRef} className="video-video" />
          </div>
          <center className="action-bottom-button">
            <ButtonToolbar>
              <IconButton
                icon={<Icon name="call_end" />}
                color="red"
                circle
                size="lg"
                appearance="primary"
                onClick={leaveRoom}
              />
              <div>
                <Dropdown
                  renderToggle={(props, ref) => (
                    <IconButton
                      {...props}
                      icon={<Icon name="more_vert" />}
                      circle
                      size="lg"
                      ref={ref}
                    />
                  )}
                  placement="topStart"
                >
                  <Dropdown.Item icon={<Icon name="signature" />}
                  onClick={() => setIsSigningModalOpen(true)}>
                    {translation.sign_now}
                  </Dropdown.Item>
                  <Dropdown.Item
                    icon={<Icon name="desktop_windows" />}
                    onClick={isSharing ? stopScreenShare : startScreenShare}
                  >
                    {isSharing
                      ? translation.stop_share_screen
                      : translation.stop_share_screen}
                  </Dropdown.Item>
                  <Dropdown.Item icon={<Icon name="folder_open" />}>
                    {translation.view_attachments}
                  </Dropdown.Item>
                  <Dropdown.Item icon={<Icon name="info" />}>
                    {translation.info}
                  </Dropdown.Item>
                </Dropdown>
              </div>
            </ButtonToolbar>
          </center>

          <div className="right-requirements"></div>
        </div>

        {/* info screen */}
        <ServiceInfo openInfo={openInfo} setOpenInfo={(e) => setOpenInfo(e)} />
        <SigningModal 
          open={isSigningModalOpen} 
          onClose={() => setIsSigningModalOpen(false)}
        />
      </>
    );
  }

  return <div>Loading...</div>;
};

export default MyRoom;
