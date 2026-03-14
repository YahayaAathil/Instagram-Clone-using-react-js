import react, {useEffect,useState} from 'react'


function Posts() {

  const [Posts,setPosts] = useState([])

  useEffect(()=>{
    fetch('http://localhost:4000/posts').
    then((data)=>data.json()).
    then((data=>setPosts(data))).
    catch(err=>console.log(err))
  },[])
  
  return (
    <div className='d-flex justify-content-center'>
      {Posts.length > 0 ? (
        <div>
          {Posts.map((post)=>(
            <div key={post.id}>
              <div className='profilepic d-flex'>
               <img className="dp rounded-circle" src={post.user.profile_pic} alt=''/>
               <h5>{post.user.username}</h5>
              </div>
              <img className="image" src={post.image}></img>
              <div>
                <i className="bi bi-heart"></i>
                <i className="bi bi-chat"></i>
                <i className="bi bi-send"></i>
              </div>
              <div>
                <b>{post.likes} Likes</b>
              </div>
              <p>{post.caption}</p>
            </div>
          ))}
        </div>
      ):(
        <div>Loading posts</div>
      )}
    </div>
  )
}

export default Posts
