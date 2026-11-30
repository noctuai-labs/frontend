import { Point } from 'types/analyticsTypes';
import { FireSettings } from 'types/analytics/fire/Fire';

export interface FireSmokeSettings extends FireSettings {
  roi: Point[];
}

export type FireSmokeStreamData = {
  fireConfidence: number;
  smokeConfidence: number;
  isFireDetected: boolean;
  isSmokeDetected: boolean;
};
