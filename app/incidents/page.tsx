
'use client'

import { useDisasterState } from '@/hooks/useDisasterState';
import IncidentTable from '@/components/IncidentTable';

export default function IncidentsPage() {
    const { incidents } = useDisasterState();

    return (
        <div className="h-full flex flex-col p-6 bg-tac-bg overflow-hidden">
            <div className="flex-1 h-full">
                <IncidentTable incidents={incidents} />
            </div>
        </div>
    );
}
