import React from 'react';
import { useState, useEffect, useRef } from 'react';
import './app.css';

function App() {
  const [userList, setUserList] = useState([]);
  const [page, setPage] = useState(10);
  const callApi = useRef(false);
  const container = useRef();
  
 const getUserListOnScroll = () => {
  fetch(`https://dummyjson.com/users?limit=${page}&skip=0`).then(res => res.json())
  .then(res => {
    setUserList(res.users);
    callApi.current = false
  }).catch(err => console.log(err));
 }

 const handlePagination = (action) => {
    setPage(pre => pre + 10);
  // }
 }

 const debounce = (fun) => {
  let timer;
  return ()=>{
    clearTimeout(timer);
    timer = setTimeout(()=>{
        fun()
    },500)
  }
 }

 const doSomeThing = debounce(handlePagination)
const handleScrollFetch = () => {
  if(window.scrollY + window.innerHeight >= document.body.offsetHeight - 200 && !callApi.current){
      doSomeThing()
      callApi.current = true;
    }
 }

  useEffect(() => {
    getUserListOnScroll();
    callApi.current = true
  },[page]);

  useEffect(() => {
    
    window.addEventListener('scroll', handleScrollFetch);
    return () =>{
      window.removeEventListener('scroll', handleScrollFetch);
    }
  },[])
  
  return (
    <div className='main-section' ref={container}>
      { !callApi.current 
        ? <div className='main-section'>
            {userList.length > 0 && userList.map((user, index) => 
              <div className='main-card' key={user?.id} > 
                <img className='image' alt={`user-img-${user?.id}`} src={user?.image || '#'} />
                <h4 className='name'>{`${user.firstName || '-'} ${user.lastName || '-'}`}</h4>
                <p className='age'>Age {user.age || '0'}</p>
                <hr/>
                <p className='email'>EMAIL</p>
                <p className='mail-id'>{user.email || '--'}</p>
              </div>
            )}
            <button type='submit' onClick={() => handlePagination('prev')} > Prev</button>
            <button type='submit' onClick={() => handlePagination('next')} > Next</button>
        </div>
        : <div> 
            <p>Loading...</p>
          </div>
        }
    </div>
  )
}

export default App
