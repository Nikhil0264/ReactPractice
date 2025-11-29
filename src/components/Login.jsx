import React,{useState,useContext} from 'react'
import UserContext from '../contexts/UserContext';

function Login() {
  const [username,SetUsername] = useState('');
    const [password,setPassword] = useState('');
    const {setUser} = useContext(UserContext);
    const handleSubmit = (e) =>{
        e.preventDefault();
        setUser({username,password});
    }
  return (
    <>
      <h2>Login</h2>
      <input type='text'
      value={username}
      onChange={(e)=>SetUsername(e.target.value)}
      placeholder='username'/>
      <input type='password'
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
      placeholder='password'/>
      <button onClick={handleSubmit}>Submit</button>
    </>
  )
}

export default Login
