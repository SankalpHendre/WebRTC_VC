import React from "react";

import { TbArrowsDiagonalMinimize2 } from "react-icons/tb";
import { useNavigate } from "react-router-dom";
// import "./TopNav.css";

const TopNav = ({ isMini, setIsMini, roomId }) => {
  const toggleMini = () => {
    setIsMini(prev => !prev);
  };
  const navigate = useNavigate();

  return (
    // <div className={`topnav ${isMini ? "mini" : ""}`}>
    //   <div className="topnav-inner">
    //     <div className="title">Video Call</div>
    //     <div className="min-btn" onClick={toggleMini}>
    //       <TbArrowsDiagonalMinimize2 />
    //     </div>

    //   </div>
    //      <div className="divider" />
    // </div>
    <div style={{
      width: '96.7%',
      height: '1%',
      gap: '16px',
      paddingTop: '12px',
      paddingRight: '20px',
      paddingBottom: '12px',
      paddingLeft: '20px',
      borderBottom: '1px solid #E2E3E5',
      background: 'white',

      borderTopLeftRadius: '16px',
      borderTopRightRadius: '16px',

    }}>
      <div style={{ gap: '8px', display: 'flex' }}>
        <div style={{ fontFamily: 'Montserrat', fontWeight: '680', fontStyle: 'SemiBold', fontSize: '18px', color: '#232323', width: '98%'}}>Video Call</div>
        <div style={{border:'1px solid black', width:'22px',height:'20px', display:'flex',justifyContent:'center',alignItems:'center',borderRadius:'5px',cursor:'pointer'}} onClick={() => setIsMini(true)}>
          <TbArrowsDiagonalMinimize2></TbArrowsDiagonalMinimize2>
        </div>
      </div>
    </div>
  );
};

export default TopNav;