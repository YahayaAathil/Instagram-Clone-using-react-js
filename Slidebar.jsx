import React from 'react'
import { useNavigate } from 'react-router-dom'

function Slidebar() {

  const navigate = useNavigate()

  return (
    <div className="m-3 position-fixed">
        <div className="d-flex flex-column gap-3">
            <img src='assets\Instagram_text.png' className='instagramtext'/>
            <div><i className="bi bi-house"></i>Home</div>
            <div><i className="bi bi-search"></i>Search</div>
            <div><i className="bi bi-compass"></i>Explore</div>
            <div><i className="bi bi-play-btn"></i>Reels</div>
            <div><i className="bi bi-chat"></i>Messages</div>
            <div><i className="bi bi-heart"></i>Notification</div>
            <div><i className="bi bi-plus-square"></i>Create</div>
            <div onClick={()=>{navigate('/profile')}}><i className="bi bi-person-circle"></i>Profile</div>
        </div>
        <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
            <div><i className="bi bi-threads"></i>Thread</div>
            <div><i className="bi bi-list"></i>More</div>
        </div>
    </div>
  )
}

export default Slidebar
