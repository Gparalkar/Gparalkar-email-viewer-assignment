import React, {useEffect, useState} from 'react';
import { Box, Typography, Button, List, ListItem, ListItemText, Divider } from '@mui/material';
import EmailView from './EmailView';
import Compose from './Compose';

export default function Inbox({token, email, onLogout}) {
  const [emails, setEmails] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showCompose, setShowCompose] = useState(false);

  const load = async () => {
    const res = await fetch('http://localhost:8080/api/emails', { headers: { Authorization: 'Bearer '+token }});
    if(res.ok){ setEmails(await res.json()); }
  };

  useEffect(()=>{ load(); }, []);

  return <Box mt={4}>
    <Box display="flex" justifyContent="space-between" alignItems="center">
      <Typography variant="h4">Inbox — {email}</Typography>
      <Box>
        <Button variant="contained" onClick={()=>setShowCompose(true)}>Compose</Button>
        <Button variant="outlined" onClick={onLogout} style={{marginLeft:8}}>Logout</Button>
      </Box>
    </Box>
    <Box display="flex" mt={3} style={{backgroundColor: '#F2F2F2',minHeight: '400px',paddingTop: '10px',paddingRight: '10px'}}>
      <Box width="35%" mr={2} style={{borderRight:'1px solid #ddd'}}>
        <List>
          {emails.map(e => (
            <React.Fragment key={e.id}>
              <ListItem button onClick={()=>setSelected(e)} style={{backgroundColor: '#fff'}}>
                <ListItemText primary={e.subject} secondary={e.from + ' — ' + new Date(e.timestamp).toLocaleString()} />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      </Box>
      <Box flex={1} ml={2}>
        {showCompose ? <Compose token={token} from={email} onClose={()=>{ setShowCompose(false); load(); }} /> : <EmailView email={selected} />}
      </Box>
    </Box>
  </Box>
}
