import { icarusParts } from '../data/mobGuide';
import useMobChecklist from './useMobChecklist';

export default function useMobFuel(trip) {
  return useMobChecklist('zh-mob-icarus-' + trip, icarusParts, 'zh-mob-fuel:' + trip + ':');
}
