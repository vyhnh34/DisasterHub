'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';

export default function RadioMode() {
    const [message, setMessage] = useState('');
    const [logs, setLogs] = useState<string[]>(['> Radio Link Established...', '> Waiting for transmission...']);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        setLogs(prev => [...prev, `> [TX] ${message}`]);
        setMessage('');

        // Simulate echo
        setTimeout(() => {
            setLogs(prev => [...prev, `> [RX] ACK: ${new Date().toLocaleTimeString()}`]);
        }, 1000);
    };

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            bgcolor: '#000',
            p: 2,
            fontFamily: 'monospace'
        }}>
            <Box sx={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                {logs.map((log, i) => (
                    <Typography key={i} sx={{ color: 'success.main', fontFamily: 'inherit', wordBreak: 'break-word' }}>
                        {log}
                    </Typography>
                ))}
            </Box>

            <Paper
                component="form"
                onSubmit={handleSend}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    p: '2px 4px',
                    bgcolor: 'transparent',
                    borderTop: '1px solid',
                    borderColor: 'success.main',
                    borderRadius: 0
                }}
                elevation={0}
            >
                <TextField
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="TYPE MESSAGE..."
                    variant="standard"
                    fullWidth
                    InputProps={{
                        disableUnderline: false,
                        sx: {
                            color: 'success.main',
                            fontFamily: 'monospace',
                            '&:before': { borderBottom: 'none' },
                            '&:after': { borderBottom: '2px solid #22C55E' },
                            '&:hover:not(.Mui-disabled, .Mui-error):before': { borderBottom: 'none' }
                        }
                    }}
                    sx={{ input: { '&::placeholder': { color: 'rgba(34, 197, 94, 0.5)' } } }}
                />
                <IconButton
                    type="submit"
                    sx={{
                        p: '10px',
                        color: 'black',
                        bgcolor: 'success.main',
                        borderRadius: 0,
                        width: 60,
                        height: 60,
                        '&:hover': { bgcolor: '#16a34a' }
                    }}
                >
                    <Send size={24} />
                </IconButton>
            </Paper>
        </Box>
    );
}
