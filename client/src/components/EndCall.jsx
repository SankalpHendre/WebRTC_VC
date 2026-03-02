import React from 'react'
import './EndCall.css'
import { IoIosCloseCircle } from "react-icons/io";
import { MdCallEnd } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
const EndCall = () => {
    const navigate = useNavigate()
    return (
        <div className="wrapper">
            <div className='end-container'>
                <div className="end-navbar">
                    <div className="end-cross">
                        <IoIosCloseCircle size={25}></IoIosCloseCircle>
                    </div>
                </div>
                <div className="end-info">
                    <div className="end-call-info">
                        <div className="end-call-icon">
                            <MdCallEnd size={25}></MdCallEnd>
                        </div>
                        <div className='end-call-text'>
                            Call Ended
                        </div>
                        <div className="end-call-dur">
                            <div style={{ fontFamily: 'Montserrat', fontWeight: '500', fontStyle: 'Medium', fontSize: '13px', color: '#9E9E9E' }}>Call Duration : </div>
                            <div style={{ fontFamily: 'Montserrat', fontWeight: '500', fontStyle: 'Medium', fontSize: '15px', color: 'black' }}>00:00</div>
                        </div>
                    </div>
                    <div className="end-summary">
                        <div style={{ fontFamily: 'Montserrat', fontWeight: '600', fontStyle: 'Medium', fontSize: '14px', color: 'black' }}>AI Call Summary</div>

                        <ul style={{ fontFamily: 'Montserrat', fontWeight: '500', fontStyle: 'Medium', fontSize: '12px', color: '#505050' }}>
                            <li>Patient discussed menstrual history including irregular cycle pattern lasting approximately 40–45 days. </li>
                            <li>Patient reported mild dysmenorrhea with moderate menstrual flow. </li>
                            <li>No history of intermenstrual bleeding or amenorrhea was reported. </li>
                            <li>Doctor advised further evaluation and possible hormonal assessment.</li>

                        </ul>

                    </div>
                    <div className="end-buttons">
                        <div className="button1" onClick={() => navigate('/viewtranscript')}>View Transcript</div>
                        <div className="button2">✨ Scan Transcript for AI Insights</div>
                        <div className="button3" onClick={() => navigate('/patientfeedback')}>Ask for Feedback</div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default EndCall