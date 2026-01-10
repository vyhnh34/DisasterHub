
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useDisasterState() {
    const { data: volunteers, error: volError } = useSWR('/api/volunteers', fetcher, { refreshInterval: 2000 });
    const { data: incidents, error: incError } = useSWR('/api/incidents', fetcher, { refreshInterval: 2000 });
    const { data: missions, mutate: mutateMissions } = useSWR('/api/missions/pending', fetcher, { refreshInterval: 2000 });

    return {
        volunteers: volunteers || [],
        incidents: incidents || [],
        pendingMissions: missions || [],
        isLoading: !volunteers && !incidents,
        isError: volError || incError,
        mutateMissions
    };
}
