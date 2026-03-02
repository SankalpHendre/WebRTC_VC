import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const Homepage = () => {
  const [email, setEmail] = useState("");
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  // Generate random 8-char room ID
  const generateRoomId = () => Math.random().toString(36).substring(2, 10);

  const joinRoom = () => {
    if (!email) return alert("Enter your email");

    const finalRoomId = roomId || generateRoomId();

    // Navigate and pass email via state
    sessionStorage.setItem("userEmail", email);
    navigate(`/room/${finalRoomId}`, { state: { email } });
  };

  return (
    <div className="lobby-container">
      <form onSubmit={joinRoom}>
        <h4>👨‍⚕️ Doctor Login</h4>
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
  );
};
export default Homepage;
