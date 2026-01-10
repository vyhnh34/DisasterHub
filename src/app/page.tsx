import { getMissions } from './actions';
import MissionDashboard from '@/components/MissionDashboard';

export const dynamic = 'force-dynamic'; // Ensure real-time data

export default async function Page() {
  const missions = await getMissions();

  return <MissionDashboard initialMissions={missions} />;
}
