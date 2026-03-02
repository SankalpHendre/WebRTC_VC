
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const PatientLogin = () => {
  const [email, setEmail] = useState("");
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  const joinRoom = () => {
    if (!email) return alert("Enter your email");

    const finalRoomId = roomId ;

    // Navigate and pass email via state
    navigate(`/patient/room/${finalRoomId}`, { state: { email } });
  };

  return (
    <>
     <div className="lobby-container">
            <form onSubmit={joinRoom}>
                <h4>🧑 Patient Login</h4>
                <input
                    type="email"
                    id="email"
                    value={email}
                    placeholder="Enter Email"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <br />
                <input
                    type="text"
                    id="room"
                    value={roomId}
                    placeholder="Enter room"
                    onChange={(e) => setRoomId(e.target.value)}
                    required
                />
                <br />
                <button className="lobby-btn1">Join</button>
            </form>
        </div>
    </>
  );
};
export default PatientLogin;
