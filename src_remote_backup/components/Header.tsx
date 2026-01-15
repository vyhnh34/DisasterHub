'use client';

import { useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';

export default function Header() {
    const [isOnline, setIsOnline] = useState(true);
    const [userName, setUserName] = useState('');
    const [isEditingName, setIsEditingName] = useState(true);

    const handleNameSubmit = () => {
        if (userName.trim()) {
            setIsEditingName(false);
        }
    };

    return (
        <AppBar position="sticky" elevation={0}>
            <Toolbar sx={{ justifyContent: 'space-between', minHeight: '64px' }}>
                <Button
                    onClick={() => setIsOnline(!isOnline)}
                    variant="outlined"
                    color={isOnline ? "success" : "error"}
                    sx={{
                        display: 'flex',
                        gap: 1,
                        borderWidth: '1px',
                        '&:hover': { borderWidth: '1px' },
                        fontFamily: 'inherit',
                    }}
                >
                    {isOnline ? <Wifi size={18} /> : <WifiOff size={18} />}
                    {isOnline ? 'ONLINE' : 'OFFLINE'}
                </Button>

                <Box
                    sx={{ flexGrow: 1, mx: 2, display: 'flex', justifyContent: 'center' }}
                    onDoubleClick={() => setIsEditingName(true)}
                >
                    <TextField
                        placeholder="ENTER NAME HERE"
                        variant="standard"
                        size="small"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        onBlur={handleNameSubmit}
                        onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
                        InputProps={{
                            readOnly: !isEditingName,
                        }}
                        sx={{
                            width: '100%',
                            maxWidth: '200px',
                            input: {
                                textAlign: 'center',
                                color: isEditingName ? 'primary.main' : 'text.disabled',
                                fontFamily: 'monospace',
                                fontSize: '0.875rem',
                                cursor: isEditingName ? 'text' : 'pointer', // Hint interaction
                                '&::placeholder': {
                                    color: 'text.secondary',
                                    fontStyle: 'italic',
                                    opacity: 0.5
                                }
                            },
                            '& .MuiInput-underline:before': {
                                borderBottomColor: isEditingName ? 'rgba(255,255,255,0.1)' : 'transparent'
                            },
                            '& .MuiInput-underline:after': {
                                borderBottomColor: 'primary.main'
                            },
                            '&:hover:not(.Mui-disabled, .Mui-error):before': {
                                borderBottomColor: isEditingName ? 'rgba(255,255,255,0.3)' : 'transparent'
                            },
                        }}
                    />
                </Box>

                <Box sx={{ opacity: 0.8 }}>

                    <Typography variant="caption" sx={{ fontFamily: 'inherit' }}>
                        87%
                    </Typography>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
