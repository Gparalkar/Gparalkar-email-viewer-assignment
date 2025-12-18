import React, { useState } from 'react';
import { CssBaseline, Container } from '@mui/material';
import Login from './pages/Login';
import Inbox from './pages/Inbox';

function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [email, setEmail] = useState(localStorage.getItem('email'));

  if(!token) {
    return <Container><CssBaseline /><Login onLogin={(t,e)=>{setToken(t); setEmail(e); localStorage.setItem('token', t); localStorage.setItem('email', e);}}/></Container>
  }
  return <Container><CssBaseline /><Inbox token={token} email={email} onLogout={()=>{localStorage.removeItem('token'); localStorage.removeItem('email'); setToken(null); setEmail(null);}}/></Container>
}
export default App;
