import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

export default function EmailView({email}) {
  if(!email) return <Paper style={{padding:20}}>Select an email from the list</Paper>
  return <Paper style={{padding:20}}>
    <Typography variant="h6">{email.subject}</Typography>
    <Typography variant="subtitle2">From: {email.from} | To: {email.to}</Typography>
    <Box mt={2}><div style={{whiteSpace:'pre-wrap'}} dangerouslySetInnerHTML={{ __html: email.body }}></div></Box>
  </Paper>
}
