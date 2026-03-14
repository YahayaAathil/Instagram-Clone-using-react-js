import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Profile() {

    const [profile,setProfile] = useState(null)

    const[followers,setFollowers] = useState([])

    const[unfollowed,setUnfollowed] = useState(0)

    useEffect(()=>{
        axios.get('http://localhost:4000/profile')
        .then(data=> setProfile(data.data))
        .catch(err=>console.log(err))

        axios.get('http://localhost:4000/followers')
        .then(data=>setFollowers(data.data))
        .catch(err=>console.log(err))
    },[unfollowed])

    function HandleOnchange(e){
        setProfile(prev=>({
            ...prev,
            [e.target.name]:e.target.value
        }))
    }

    const HandleUpdate = async()=>{
        axios.put('http://localhost:4000/profile',profile)
        .then(console.log('updated'))
        .catch(err=>console.log(err))
    }

    const handleUnfollowed = async (id)=>{
      axios.delete(`http://localhost:4000/followers/${id}`)
      .then(alert('Unfollowed'))
      .then(setUnfollowed(!unfollowed))
      .catch(err=>console.log(err))
    }
  return (
    <div className='m-5'>
      {profile? (
        <div>
            <img src={profile.profile_pic} className="profile rounded-circle"alt=''/>
            <h5>{profile.username}</h5>
            <input type='text'
                    value={profile.username}
                    name='username'
                    className='form-control my-5'
                    onChange={HandleOnchange}/>

            <input type='text'
                    value={profile.profile_pic}
                    name='profile_pic'
                    className='form-control'
                    onChange={HandleOnchange}/>

            <button className='btn btn-primary my-5' onClick={HandleUpdate}>update</button>
        </div>
      ):(
        <div>Loading profile</div>
      )}

      {followers.length > 0 ? (
          followers.map(follower=>(
            <div key={followers.id} className='d-flex my-2'>
              {follower.username}
              <button className='btn btn-secondary ms-auto' onClick={()=>{handleUnfollowed(follower.id)}}>UnFollow</button>
            </div>
            ))
      ):(
        <div>Loading followers</div>
      )}
    </div>
  )
}

export default Profile
