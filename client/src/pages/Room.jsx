import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import "./Room.css";
import '../components/minScreen.css';
import Draggable from 'react-draggable';
import { FiMaximize2 } from "react-icons/fi";
import RightSideBar from "../components/RightSideBar";
import TopNav from "../components/TopNav";
import ChatSidebar from "../components/ChatSidebar";
import TransSideBar from "../components/TransSideBar";
import InfoSideBar from "../components/InfoSideBar";
import ApptDetails from "../components/ApptDetails";
import RemoteVideo from "../components/RemoteVideo";
const VideoRoom = () => {
  const { roomId } = useParams();

  const email = sessionStorage.getItem("userEmail") || "";

  // WebRTC refs
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const socketRef = useRef(null);
  const peerRef = useRef(null);
  const localStreamRef = useRef(null);
  const remoteStreamRef = useRef(new MediaStream());
  const screenStreamRef = useRef(null);
  const [activeSidebar, setActiveSidebar] = useState(null);
  const activeSidebarRef = useRef(activeSidebar);
  const nodeRef = useRef(null);
  const iceQueue = useRef([]); // Holds candidates that arrive too early

  // STT refs
  const sttSocketRef = useRef(null);
  const audioContextRef = useRef(null);
  const processorRef = useRef(null);

  // State
  const [connected, setConnected] = useState(false);
  const [sttConnected, setSttConnected] = useState(false);
  const [isCaller, setIsCaller] = useState(false);
  const [myStream, setMyStream] = useState(null);
  const [notes, setNotes] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedClinic, setSelectedClinic] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [speakerOn, setSpeakerOn] = useState(true);
  const [patientMuted, setPatientMuted] = useState(false);
  const [name, setName] = useState("Sankalp Hendre");
  const [chatMessages, setChatMessages] = useState([]);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [unreadChat, setUnreadChat] = useState(false);
  const [isMini, setIsMini] = useState(false);
  const role = 'Doctor'


  /* =========================
       Screeen Share
   ========================== */
  const toggleScreenShare = async () => {
    if (!isScreenSharing) {
      try {
        // 1. Get the screen stream
        const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        screenStreamRef.current = screenStream;

        // 2. Find the video sender and replace the track
        const videoTrack = screenStream.getVideoTracks()[0];
        const sender = peerRef.current.getSenders().find((s) => s.track.kind === "video");

        if (sender) {
          sender.replaceTrack(videoTrack);
        }

        // 3. Update local UI preview
        localVideoRef.current.srcObject = screenStream;
        setIsScreenSharing(true);

        // 4. Handle user clicking "Stop Sharing" in the browser's native bar
        videoTrack.onended = () => {
          stopScreenShare();
        };
      } catch (err) {
        console.error("Error sharing screen:", err);
      }
    } else {
      stopScreenShare();
    }
  };

  const stopScreenShare = () => {
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach((track) => track.stop());
    }

    // Revert back to the camera track
    const cameraTrack = localStreamRef.current.getVideoTracks()[0];
    const sender = peerRef.current.getSenders().find((s) => s.track.kind === "video");

    if (sender) {
      sender.replaceTrack(cameraTrack);
    }

    // Restore camera preview locally
    localVideoRef.current.srcObject = localStreamRef.current;
    setIsScreenSharing(false);
  };





  /* =========================
      Send Chat Mesggage
  ========================== */

  const sendChatMessage = (text) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      const messageData = {
        type: "chat",
        text: text,
        sender: name, // Uses the 'name' state already in your component
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      socketRef.current.send(JSON.stringify(messageData));

      // Add own message to local state
      setChatMessages((prev) => [...prev, messageData]);
    }
  };
  /* =========================
      Create Peer Connection
  ========================== */
  const createPeer = () => {
    peerRef.current = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStreamRef.current;
    }
    remoteVideoRef.current.srcObject = remoteStreamRef.current;

    peerRef.current.ontrack = (event) => {
      event.streams[0].getTracks().forEach((track) => {
        remoteStreamRef.current.addTrack(track);
      });
    };

    peerRef.current.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current.send(
          JSON.stringify({ type: "ice", candidate: event.candidate }),
        );
      }
    };
  };

  /* =========================
      Start Camera
  ========================== */
  const startCamera = async () => {
    if (localStreamRef.current) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      setMyStream(stream);
      localStreamRef.current = stream;
      localVideoRef.current.srcObject = stream;

      stream
        .getTracks()
        .forEach((track) => peerRef.current.addTrack(track, stream));
    } catch (err) {
      console.error("Camera error:", err);
      alert("Failed to access camera/microphone");
    }
  };

  /* =========================
      Start Call
  ========================== */
  const startCall = async () => {
    setIsCaller(true);
    await startCamera();

    const offer = await peerRef.current.createOffer();
    await peerRef.current.setLocalDescription(offer);

    socketRef.current.send(JSON.stringify({ type: "offer", offer }));
  };

  const toggleSpeaker = () => {
    if (!remoteVideoRef.current) return;

    const videoElement = remoteVideoRef.current;

    // Toggle mute
    videoElement.muted = !videoElement.muted;

    setSpeakerOn((prev) => !prev);
  };
  /* =========================
      WebRTC Signaling
  ========================== */
  useEffect(() => {
    // socketRef.current = new WebSocket(`ws://127.0.0.1:8000/ws/call/${roomId}/`);
    socketRef.current = new WebSocket(
      `ws://192.168.10.155:8000/ws/call/${roomId}/`,
    );

    createPeer();

    socketRef.current.onopen = () => {
      setConnected(true);
      // Register as Doctor
      socketRef.current.send(
        JSON.stringify({ type: "register_role", role: "Doctor" }),
      );
    };

    socketRef.current.onmessage = async (e) => {
      const data = JSON.parse(e.data);
      if (data.type === "chat") {
        console.log("New message received:", data);
        setChatMessages((prev) => [...prev, data]);

        if (activeSidebarRef.current !== "chat") {
          setUnreadChat(true);
        }
      }

      if (data.type === "offer") {
        await startCamera();
        await peerRef.current.setRemoteDescription(
          new RTCSessionDescription(data.offer),
        );

        const answer = await peerRef.current.createAnswer();
        await peerRef.current.setLocalDescription(answer);

        socketRef.current.send(JSON.stringify({ type: "answer", answer }));
      }

      if (data.type === "answer") {
        await peerRef.current.setRemoteDescription(
          new RTCSessionDescription(data.answer),
        );
      }

      if (data.type === "ice") {
        try {
          await peerRef.current.addIceCandidate(
            new RTCIceCandidate(data.candidate),
          );
        } catch (err) {
          console.error("ICE error:", err);
        }
      }
    };

    // socketRef.current.onmessage = async (e) => {
    //   const data = JSON.parse(e.data);

    //   // 1. Handle incoming ICE Candidates
    //   if (data.type === "ice") {
    //     const candidate = new RTCIceCandidate(data.candidate);
    //     // Only add if we have the remote description, otherwise queue it
    //     if (peerRef.current.remoteDescription && peerRef.current.remoteDescription.type) {
    //       try {
    //         await peerRef.current.addIceCandidate(candidate);
    //       } catch (err) {
    //         console.error("ICE error:", err);
    //       }
    //     } else {
    //       iceQueue.current.push(candidate);
    //     }
    //   }

    //   // 2. Handle incoming Offer
    //   if (data.type === "offer") {
    //     await startCamera();
    //     await peerRef.current.setRemoteDescription(new RTCSessionDescription(data.offer));

    //     // Flush queued ICE candidates
    //     while (iceQueue.current.length > 0) {
    //       await peerRef.current.addIceCandidate(iceQueue.current.shift());
    //     }

    //     const answer = await peerRef.current.createAnswer();
    //     await peerRef.current.setLocalDescription(answer);
    //     socketRef.current.send(JSON.stringify({ type: "answer", answer }));
    //   }

    //   // 3. Handle incoming Answer
    //   if (data.type === "answer") {
    //     await peerRef.current.setRemoteDescription(new RTCSessionDescription(data.answer));

    //     // Flush queued ICE candidates
    //     while (iceQueue.current.length > 0) {
    //       await peerRef.current.addIceCandidate(iceQueue.current.shift());
    //     }
    //   }

    //   // 4. Handle Chat
    //   if (data.type === "chat") {
    //     setChatMessages((prev) => [...prev, data]);
    //     if (activeSidebarRef.current !== "chat") {
    //       setUnreadChat(true);
    //     }
    //   }
    // };



    return () => {
      socketRef.current?.close();
      peerRef.current?.close();
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [roomId]);

  useEffect(() => {
    activeSidebarRef.current = activeSidebar;
    if (activeSidebar === "chat") {
      setUnreadChat(false);
    }
  }, [activeSidebar]);

  /* =========================
      STT: Connect to Django Gateway
  ========================== */
  useEffect(() => {
    if (!myStream) return;

    // Connect to Django STT WebSocket
    sttSocketRef.current = new WebSocket(
      //  `ws://127.0.0.1:8000/ws/stt/${roomId}/`,
      `ws://192.168.10.155:8000/ws/stt/${roomId}/`,
    );

    sttSocketRef.current.onopen = () => {
      console.log("✅ Connected to Django STT Gateway");
      setSttConnected(true);

      // Register role first
      sttSocketRef.current.send(
        JSON.stringify({ type: "register_role", role: "Doctor" }),
      );

      // Wait a bit for registration, then start audio
      setTimeout(() => {
        startAudioCapture();
      }, 500);
    };

    sttSocketRef.current.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);

        if (data.type === "transcript") {
          const timestamp = new Date().toLocaleTimeString();
          const newEntry = {
            speaker: data.speaker,
            text: data.text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            role: data.speaker === "Doctor" ? "doctor-note" : "patient-note"
          };

          setNotes((prev) => [...prev, newEntry]);
        }

        if (data.type === "error") {
          console.error("STT Error:", data.message);
        }
      } catch (err) {
        console.error("Error parsing STT message:", err);
      }
    };

    sttSocketRef.current.onerror = (err) => {
      console.error("STT Socket error:", err);
      setSttConnected(false);
    };

    sttSocketRef.current.onclose = () => {
      console.log("❌ STT Socket closed");
      setSttConnected(false);
      stopAudioCapture();
    };

    return () => {
      stopAudioCapture();
      sttSocketRef.current?.close();
    };
  }, [myStream, roomId]);

  /* =========================
      Capture Audio and Send to Django
  ========================== */
  const startAudioCapture = () => {
    if (!myStream) return;

    try {
      // Create AudioContext
      audioContextRef.current = new (
        window.AudioContext || window.webkitAudioContext
      )({ sampleRate: 16000 });

      const source = audioContextRef.current.createMediaStreamSource(
        new MediaStream(myStream.getAudioTracks()),
      );

      // Create ScriptProcessor for audio data
      processorRef.current = audioContextRef.current.createScriptProcessor(
        4096,
        1,
        1,
      );

      processorRef.current.onaudioprocess = (e) => {
        if (sttSocketRef.current?.readyState === WebSocket.OPEN) {
          const inputData = e.inputBuffer.getChannelData(0);

          // Convert float32 to int16
          const int16Data = new Int16Array(inputData.length);
          for (let i = 0; i < inputData.length; i++) {
            const s = Math.max(-1, Math.min(1, inputData[i]));
            int16Data[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
          }

          // Send to Django
          sttSocketRef.current.send(int16Data.buffer);
        }
      };

      source.connect(processorRef.current);
      processorRef.current.connect(audioContextRef.current.destination);

      console.log("🎤 Started sending audio to Django (Doctor)");
    } catch (err) {
      console.error("Error starting audio capture:", err);
    }
  };

  const stopAudioCapture = () => {
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  /* =========================
    Toggle Microphone
========================= */
  const toggleMic = () => {
    if (!localStreamRef.current) return;

    localStreamRef.current.getAudioTracks().forEach((track) => {
      track.enabled = !track.enabled;
    });

    setMicOn((prev) => !prev);
  };

  /* =========================
    Toggle Camera
========================= */
  const toggleCamera = () => {
    if (!localStreamRef.current) return;

    localStreamRef.current.getVideoTracks().forEach((track) => {
      track.enabled = !track.enabled;
    });

    setCameraOn((prev) => !prev);
  };

  /* =========================
      Save Notes to Database
  ========================== */
  const saveNotes = async () => {
    if (!notes.trim()) {
      alert("No notes to save");
      return;
    }

    setIsSaving(true);

    try {
      // const response = await fetch("http://127.0.0.1:8000/api/save-notes/", {
      const response = await fetch(
        "http://127.0.0.1:8000/api/save-notes/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            notes,
            patient_id: selectedPatient,
            clinic_id: selectedClinic,
            doctor_id: selectedDoctor,
          }),
        },
      );

      if (response.ok) {
        alert("✅ Notes saved successfully!");
      } else {
        const error = await response.json();
        alert(`❌ Error: ${error.error || "Failed to save notes"}`);
      }
      setNotes("");
    } catch (err) {
      console.error("Save error:", err);
      alert("❌ Network error. Could not save notes.");
    } finally {
      setIsSaving(false);
    }
  };
  /* =========================
    End Call
========================= */
  const endCall = () => {
    try {
      // Stop sending audio to STT
      stopAudioCapture();

      // Close STT socket
      if (sttSocketRef.current) {
        sttSocketRef.current.close();
        sttSocketRef.current = null;
      }

      // Close WebRTC peer
      if (peerRef.current) {
        peerRef.current.close();
        peerRef.current = null;
      }

      // Close signaling socket
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }

      // Stop camera + mic tracks
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
        localStreamRef.current = null;
      }

      // Clear remote stream
      if (remoteStreamRef.current) {
        remoteStreamRef.current.getTracks().forEach((track) => track.stop());
      }

      // Reset UI
      setMyStream(null);
      setConnected(false);
      setSttConnected(false);
      setIsCaller(false);
      setMicOn(true);
      setCameraOn(true);

      console.log("📴 Call ended successfully");
    } catch (err) {
      console.error("Error ending call:", err);
    }
  };

  /* =========================
      UI
  ========================== */
  return (
    <>


      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', width: '100%', background: 'rgba(250, 250, 250, 1)' }}>
        <button onClick={startCall}>call</button>
        <div className={`${isMini ? "min-body" : "max-body"}`}>
          <TopNav roomId={roomId} isMini={isMini} setIsMini={setIsMini}></TopNav>
          <div style={{ display: 'flex', background: 'white', borderBottomRightRadius: '16px', borderBottomLeftRadius: '16px', height: '100%', width: '100%' }}>
            <RemoteVideo mode={`${isMini ? "mini" : "full"}`} myStream={localVideoRef} remoteStream={remoteVideoRef} patientMuted={patientMuted} toggleVideo={toggleCamera} toggleAudio={toggleMic} endCall={endCall} isSidebarOpen={!!activeSidebar} name={name} role={role} toggleScreenShare={toggleScreenShare} isScreenSharing={isScreenSharing} VideoOn={cameraOn}></RemoteVideo>
            {
              !isMini && <RightSideBar
                activeSidebar={activeSidebar}
                setActiveSidebar={setActiveSidebar}
                unreadChat={unreadChat}
              ></RightSideBar>
            }




            {!isMini && activeSidebar === "chat" && <ChatSidebar activeSidebar={activeSidebar} setActiveSidebar={setActiveSidebar} messages={chatMessages} onSendMessage={sendChatMessage} myName={name} />}
            {!isMini && activeSidebar === "notes" && <TransSideBar notes={notes} activeSidebar={activeSidebar} setActiveSidebar={setActiveSidebar} />}
            {!isMini && activeSidebar === "person" && <InfoSideBar activeSidebar={activeSidebar} setActiveSidebar={setActiveSidebar} />}
            {!isMini && activeSidebar === "alert" && <ApptDetails activeSidebar={activeSidebar} setActiveSidebar={setActiveSidebar} />}



          </div>




        </div>
      </div>





    </>
  );
};

export default VideoRoom;
