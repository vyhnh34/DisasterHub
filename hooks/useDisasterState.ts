
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

import { useWebSocket } from './useWebSocket';
import { useCallback, useEffect } from 'react';

export function useDisasterState() {
    const { data: volunteers, error: volError, mutate: mutateVolunteers } = useSWR('/api/volunteers', fetcher, { refreshInterval: 2000 });
    const { data: incidents, error: incError, mutate: mutateIncidents } = useSWR('/api/incidents', fetcher, { refreshInterval: 2000 });
    const { data: missions, mutate: mutatePendingMissions } = useSWR('/api/missions/pending', fetcher, { refreshInterval: 2000 });
    const { data: activeMissions, mutate: mutateActiveMissions } = useSWR('/api/missions/active', fetcher, { refreshInterval: 2000 });
    const { data: resources, mutate: mutateResources } = useSWR('/api/resources', fetcher, { refreshInterval: 5000 });

    useEffect(() => {
        if (incidents) {
            console.log(incidents.length)

        }

    }, [incidents])

    const handleWebSocketMessage = useCallback((msg: any) => {
        console.log("WS Message:", msg.type);
        if (msg.type === 'incident_created' || msg.type === 'incident_updated' || msg.type === 'incident_deleted') {
            mutateIncidents();
        }
        if (msg.type === 'mission_created' || msg.type === 'mission_updated') {
            mutateActiveMissions();
            mutatePendingMissions();
            // Missions updates might affect incidents (dispatched status)
            mutateIncidents();
        }
        if (msg.type === 'volunteer_updated') {
            mutateVolunteers();
        }
        if (msg.type === 'reload' || msg.reload) {
            mutateIncidents();
            mutateActiveMissions();
            mutatePendingMissions();
            mutateVolunteers();
            mutateResources();
        }
    }, [mutateIncidents, mutateActiveMissions, mutatePendingMissions, mutateVolunteers, mutateResources]);

    useWebSocket(handleWebSocketMessage);

    return {
        volunteers: volunteers || [],
        incidents: incidents || [],
        pendingMissions: missions || [],
        activeMissions: activeMissions || [],
        resources: resources || [],
        isLoading: !volunteers && !incidents && !resources,
        isError: volError || incError,
        mutateActiveMissions
    };
}
