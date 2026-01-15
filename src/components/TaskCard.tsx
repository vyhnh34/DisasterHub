'use client';

import { MapPin, AlertTriangle, CheckSquare } from 'lucide-react';
import { Mission } from '@/lib/mockFieldData';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';

interface TaskCardProps {
    mission: Mission;
    onAccept: (id: string) => void;
}

export default function TaskCard({ mission, onAccept }: TaskCardProps) {
    const isPending = mission.status === 'pending';
    const isHighPriority = mission.priority === 'high';

    return (
        <Card
            sx={{
                mb: 2,
                borderLeft: 4,
                borderColor: isHighPriority ? 'error.main' : 'primary.main',
                position: 'relative',
                overflow: 'visible'
            }}
        >
            <CardContent sx={{ pb: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 'bold' }}>
                        {mission.title}
                    </Typography>
                    {isHighPriority && (
                        <Chip
                            icon={<AlertTriangle size={14} />}
                            label="HIGH PRIORITY"
                            color="error"
                            size="small"
                            variant="outlined"
                            sx={{ borderRadius: 0, height: 24, '& .MuiChip-label': { px: 1, fontSize: '0.7rem' } }}
                        />
                    )}
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, color: 'text.secondary' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <MapPin size={16} color="var(--mui-palette-primary-main)" />
                        <Typography variant="body2">{mission.location}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box
                            sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                bgcolor: isPending ? 'primary.main' : 'success.main'
                            }}
                        />
                        <Typography variant="caption" sx={{ textTransform: 'uppercase' }}>
                            {mission.status}
                        </Typography>
                    </Box>
                </Box>
            </CardContent>

            <CardActions sx={{ p: 2, pt: 0 }}>
                {isPending ? (
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={() => onAccept(mission.id)}
                        startIcon={<text>[ </text>}
                        endIcon={<text> ]</text>}
                        sx={{
                            fontWeight: 'bold',
                            color: 'black'
                        }}
                    >
                        ACCEPT MISSION
                    </Button>
                ) : (
                    <Button
                        variant="outlined"
                        color="success"
                        fullWidth
                        onClick={() => onAccept(mission.id)} // Will be handled as 'toggle' in parent
                        startIcon={<CheckSquare size={18} />}
                        sx={{
                            height: 60,
                            borderWidth: '2px',
                            fontWeight: 'bold',
                            '&:hover': {
                                borderWidth: '2px',
                                bgcolor: 'rgba(34, 197, 94, 0.1)',
                                '&:after': {
                                    content: '" (UNACCEPT)"',
                                }
                            }
                        }}
                    >
                        IN PROGRESS
                    </Button>
                )}
            </CardActions>
        </Card >
    );
}
