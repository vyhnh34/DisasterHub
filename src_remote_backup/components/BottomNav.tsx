'use client';

import { Radio, ClipboardList, Package } from 'lucide-react';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Paper from '@mui/material/Paper';

interface BottomNavProps {
    currentView: 'report' | 'radio' | 'inventory';
    onNavigate: (view: 'report' | 'radio' | 'inventory') => void;
}

export default function BottomNav({ currentView, onNavigate }: BottomNavProps) {
    return (
        <Paper
            sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100 }}
            elevation={3}
        >
            <BottomNavigation
                showLabels
                value={currentView}
                onChange={(event, newValue) => {
                    onNavigate(newValue);
                }}
                sx={{
                    height: '80px',
                    backgroundColor: 'background.default',
                    borderTop: '2px solid',
                    borderColor: 'divider'
                }}
            >
                <BottomNavigationAction
                    label="REPORT"
                    value="report"
                    icon={<ClipboardList size={24} />}
                    sx={{
                        color: 'text.secondary',
                        '&.Mui-selected': { color: 'primary.main' }
                    }}
                />
                <BottomNavigationAction
                    label="RADIO"
                    value="radio"
                    icon={<Radio size={24} />}
                    sx={{
                        color: 'text.secondary',
                        '&.Mui-selected': { color: 'primary.main' }
                    }}
                />
                <BottomNavigationAction
                    label="INVENTORY"
                    value="inventory"
                    icon={<Package size={24} />}
                    sx={{
                        color: 'text.secondary',
                        '&.Mui-selected': { color: 'primary.main' }
                    }}
                />
            </BottomNavigation>
        </Paper>
    );
}
