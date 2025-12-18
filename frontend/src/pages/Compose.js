import React, {useState} from 'react';
import { Paper, TextField, Box, Button, Typography } from '@mui/material';

export default function Compose({token, from, onClose}) {
  const [to, setTo]=useState('');
  const [subject, setSubject]=useState('');
  const [body, setBody]=useState('');
  const [err, setErr]=useState(null);

  const send = async () => {
    setErr(null);
    try {
      const res = await fetch('http://localhost:8080/api/compose', {
        method: 'POST',
        headers: {'Content-Type':'application/json', Authorization: 'Bearer '+token},
        body: JSON.stringify({from, to, subject, body})
      });
      if(res.ok){
        onClose();
      } else {
        setErr('Failed to send');
      }
    } catch (e) {
      setErr('Server error: '+e.message);
    }
  };

  return <Paper style={{padding:20}}>
    <Typography variant="h6">Compose</Typography>
    <Box mt={2}><TextField fullWidth label="To" value={to} onChange={e=>setTo(e.target.value)} /></Box>
    <Box mt={2}><TextField fullWidth label="Subject" value={subject} onChange={e=>setSubject(e.target.value)} /></Box>
    <Box mt={2}><TextField fullWidth multiline rows={8} label="Body" value={body} onChange={e=>setBody(e.target.value)} /></Box>
    {err && <Box mt={2} style={{color:'red'}}>{err}</Box>}
    <Box mt={2} display="flex" justifyContent="flex-end">
      <Button onClick={onClose}>Cancel</Button>
      <Button variant="contained" onClick={send} style={{marginLeft:8}}>Send</Button>
    </Box>
  </Paper>
}
