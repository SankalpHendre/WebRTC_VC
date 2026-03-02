import React from 'react'
import './SideBar.css'
import { IoIosChatboxes } from "react-icons/io";
import { MdSpeakerNotes } from "react-icons/md";
import { MdPerson } from "react-icons/md";
import { AiFillExclamationCircle } from "react-icons/ai";
import { FiExternalLink } from "react-icons/fi";
const InfoSideBar = ({ activeSidebar, setActiveSidebar }) => {
    return (
        <div className='sidebar-container'>
            <div className='sidebar-nav'>
                <div className='nselected' onClick={() => setActiveSidebar(activeSidebar === "chat" ? null : "chat")}>
                    <IoIosChatboxes></IoIosChatboxes>
                </div>

                <div className='nselected' onClick={() => setActiveSidebar(activeSidebar === "notes" ? null : "notes")}>
                    <MdSpeakerNotes></MdSpeakerNotes>
                </div>

                <div className='selected' onClick={() => setActiveSidebar(activeSidebar === "person" ? null : "person")}>
                    <div style={{ marginTop: '3px' }}>
                        <MdPerson></MdPerson>
                    </div>
                    <div className='chat'>
                        Information
                    </div>
                </div>

                <div className='nselected' onClick={() => setActiveSidebar(activeSidebar === "alert" ? null : "alert")}>
                    <AiFillExclamationCircle></AiFillExclamationCircle>
                </div>

            </div>
            <div className='sidebar-content'>
                <div style={{ display: 'flex', gap: '10px', color: '#5A8AEA', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ paddingTop: '2px' }}><FiExternalLink></FiExternalLink></div>
                    <div style={{ fontFamily: 'Montserrat', fontWeight: 650, fontStyle: 'SemiBold', fontSize: '14px', textAlign: 'center' }}>Go To Patient's Medical History</div>
                </div>
                <div style={{  }}>
                    <div style={{ fontFamily: 'Montserrat', fontWeight: 500, fontStyle: 'Medium', fontSize: '13px', color: '#353535', margin: '7px' }}>Patient Information</div>
                    <div style={{ borderRadius: '14px', padding: '14px', borderWidth: '1px', background: '#FFFFFF', border: '1px solid #E2E3E566', boxShadow: '0px 0px 6px 0px #0000000A' }}>
                        <div>
                            <div className='sname'>First Name:</div>
                            <div className='pname'>Emilia</div>
                            <div className='sname'>Last Name:</div>
                            <div className='pname'>Willaims</div>
                            <div className='sname'>Sex Assigned at Birth:</div>
                            <div className='pname'>Female</div>
                            <div className='sname'>Mobile No:</div>
                            <div className='pname'>+91 9876543210</div>
                            <div className='sname'>Date of Birth:</div>
                            <div className='pname'>14/04/1997</div>
                            <div className='sname'>Email ID:</div>
                            <div className='pname'>emilia.willaims@gmail.com</div>
                        </div>
                    </div>
                    <div style={{ fontFamily: 'Montserrat', fontWeight: 500, fontStyle: 'Medium', fontSize: '13px', color: '#353535', margin: '7px' }}>Partner Information</div>
                    <div style={{ borderRadius: '14px', padding: '14px', borderWidth: '1px', background: '#FFFFFF', border: '1px solid #E2E3E566', boxShadow: '0px 0px 6px 0px #0000000A' }}>
                        <div>
                            <div className='sname'>Name:</div>
                            <div className='pname'>Jonathan Willaims</div>
                            <div className='sname'>Sex Assigned at Birth:</div>
                            <div className='pname'>Male</div>
                            <div className='sname'>Mobile No:</div>
                            <div className='pname'>+91 1234567890</div>
                            <div className='sname'>Date of Birth:</div>
                            <div className='pname'>10/04/1990</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='sidebar-bottom'>

            </div>
        </div>
    )
}

export default InfoSideBar