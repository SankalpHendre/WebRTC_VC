import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import VideoRoom from "./pages/Room";
import Patient from "./pages/Patient";
import PatientLogin from "./pages/PatientLogin";
import RoleSelect from "./pages/RoleSelect";
import TopNav from "./components/TopNav";
import RemoteVideo from "./components/RemoteVideo";
import RightSideBar from "./components/RightSideBar";
import EndCall from "./components/EndCall";
import ViewTranscript from './components/ViewTranscript'
import PatientFeedback from "./components/PatientFeedback";
import SubmitFeedback from "./components/SubmitFeedback";
import MinScreen from "./components/MinScreen";
import MyCalendar from "./pages/MyCalendar";
import './index.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<RoleSelect />} />
      <Route path="/doctor" element={<Homepage />} />
      <Route path="/patientl" element={<PatientLogin />} />
      <Route path="/room/:roomId" element={<VideoRoom />} />
      <Route path="/patient/room/:roomId" element={<Patient />} />
      <Route path="/endcall" element={<EndCall></EndCall>} />
      <Route path="/viewtranscript" element={<ViewTranscript></ViewTranscript>} />
      <Route path="/patientfeedback" element={<PatientFeedback></PatientFeedback>} />
      <Route path="/thanks" element={<SubmitFeedback></SubmitFeedback>} />
      <Route path="/minscreen" element={<MinScreen></MinScreen>} />
      <Route path="/cal" element={<MyCalendar/>} />
    </Routes>
  );
}

export default App;
