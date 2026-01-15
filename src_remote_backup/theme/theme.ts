'use client';

import { createTheme } from '@mui/material/styles';
import { Geist_Mono } from 'next/font/google';

const geistMono = Geist_Mono({
    subsets: ['latin'],
    display: 'swap',
});

const tacticalTheme = createTheme({
    palette: {
        mode: 'dark',
        background: {
            default: '#1F2937', // Dark Matte
            paper: '#262626',   // Card bg
        },
        primary: {
            main: '#FACC15', // Safety Yellow
            contrastText: '#000000',
        },
        success: {
            main: '#22C55E', // Terminal Green
        },
        error: {
            main: '#EF4444', // Critical Red
        },
        text: {
            primary: '#F3F4F6',
            secondary: '#9CA3AF',
        },
        divider: '#374151',
    },
    typography: {
        fontFamily: geistMono.style.fontFamily,
        button: {
            fontWeight: 'bold',
            letterSpacing: '0.05em',
        },
        h1: { letterSpacing: '0.05em', textTransform: 'uppercase' },
        h2: { letterSpacing: '0.05em', textTransform: 'uppercase' },
        h3: { letterSpacing: '0.05em', textTransform: 'uppercase' },
        h4: { letterSpacing: '0.05em', textTransform: 'uppercase' },
        h5: { letterSpacing: '0.05em', textTransform: 'uppercase' },
        h6: { letterSpacing: '0.05em', textTransform: 'uppercase' },
    },
    shape: {
        borderRadius: 0, // Industrial look
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    minHeight: '60px', // Touch target constraint
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    borderBottom: '2px solid #374151',
                },
            },
        },
    },
});

export default tacticalTheme;
