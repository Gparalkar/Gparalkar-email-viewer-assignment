import React, {useState} from 'react';
import { Box, TextField, Button, Paper, Typography } from '@mui/material';

export default function Login({onLogin}) {
  const [email, setEmail]=useState('');
  const [password, setPassword]=useState('');
  const [err, setErr]=useState(null);

  const doLogin = async () => {
    setErr(null);
    try {
      const res = await fetch('http://localhost:8080/api/login', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({email, password})
      });
      if(res.ok){
        const j = await res.json();
        onLogin(j.token, j.email);
      } else {
        setErr('Invalid credentials');
      }
    } catch (e) {
      setErr('Server error: '+e.message);
    }
  };

  return <Paper elevation={3} style={{padding:20, marginTop:50, marginLeft: 'auto', marginRight: 'auto', maxWidth:480}}>
    <Typography variant="h5" color="#F15A25">Email Viewer — Login</Typography>
    <Box mt={2}>
      <TextField fullWidth label="Email" value={email} onChange={e=>setEmail(e.target.value)} />
    </Box>
    <Box mt={2}>
      <TextField fullWidth label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
    </Box>
    {err && <Box mt={2} style={{color:'red'}}>{err}</Box>}
    <Box mt={2} display="flex" justifyContent="space-between">
      <Button variant="contained" onClick={doLogin}>Login</Button>
      <Button variant="outlined" onClick={()=>{setEmail('test1@test.com'); setPassword('pass1')}}>Fill test1</Button>
    </Box>
  </Paper>
}
