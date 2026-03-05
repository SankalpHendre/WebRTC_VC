import React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { FaAngleDown } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";
import './myCalandar.css'
import icon from '../images/icon.png'
import women from '../images/women.png'
import AI from '../images/AI.png'
import Admin from '../images/Admin.png'
import Medical from '../images/Medical.png'
import vidailogo from '../images/vidailogo.png'
import SemenProcessing from '../images/Semen Processing.png'
import bg from '../images/bg.png'
import { IoNotificationsOutline } from "react-icons/io5";
const MyCalendar = () => {
    return (
        <div className="cal-container">
            <div className='cal-nav'>
                <div className="cal-icon">
                    <img src={icon}></img>
                </div>
                <div className='cal-text-usel'>
                    Admin
                </div>
                <div className="cal-bottom">
                    <FaAngleRight />
                </div>
                <div className='cal-text-sel'>
                    Calandar
                </div>
                <div className="nav-item-r">
                    <div className="cal-text-usel">Clinic : </div>
                    <div className="cal-text-sel">Crysta IVF, Banglore</div>
                    <div className="cal-not-icon"><IoNotificationsOutline size={20} /></div>
                    <div className="cal-acc-icon">
                        <img src={women}></img>
                    </div>
                    <div>
                        <div className="cal-text-sel">Kate Russel</div>
                        <div className="cal-text-usel">Receptionist</div>
                    </div>
                    <div className="cal-bottom">
                        <FaAngleDown />
                    </div>
                </div>
            </div>
            <div className="cal-content">
                <div className="grid-3">
                    <div className="cal-opt">
                        <div className="cal-sel-opt">
                            <img src={Admin}></img>
                        </div>
                        <div className="cal-usel-opt">
                            <img src={Medical}></img>
                        </div>
                        <div className="cal-usel-opt">
                            <img src={SemenProcessing}></img>
                        </div>
                        <div className="cal-usel-opt">
                            <img src={AI}></img>
                        </div>
                    </div>
                    <div className="cal-side-opt">
                        <div className="cal-side-ad">
                            <img src={Admin}/>Admin
                        </div>
                        <div className='cal-side-btmbg'>
                            <img src={bg}/>
                        </div>
                        <div className='cal-side-btm'> 
                             <img src={vidailogo}/>
                        </div>
                       
                    </div>

                </div>
                <div className="grid-9">
                    <div className='cal-filter-opt'>
                        <div className="cal-filter-uopt">
                            Pathology
                        </div>
                        <div className="cal-filter-uopt">
                            Semen Collection
                        </div>
                        <div className="cal-filter-sopt">
                            Admin
                        </div>
                        <div className="cal-filter-uopt">
                            Consultation
                        </div>
                        <div className="cal-filter-uopt">
                            Ultrasound
                        </div>
                        <div className="cal-filter-uopt">
                            Surgery
                        </div>
                    </div>
                    <div className="cal-cal">
                        <FullCalendar
                            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                            initialView="dayGridMonth"
                            headerToolbar={{
                                left: 'prev,next today',
                                center: 'title',
                                right: 'dayGridMonth,timeGridWeek,timeGridDay'
                            }}
                            events={[
                                { title: 'Meeting', date: '2026-03-08' },
                                { title: 'Conference', date: '2026-03-07' },

                            ]}
                            dateClick={(info) => alert('Clicked on: ' + info.dateStr)}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MyCalendar