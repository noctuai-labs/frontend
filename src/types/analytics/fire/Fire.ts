import { AnalyticsTypes } from 'context/providers/AnalyticsProvider';

export type FireSettings = {
  type: AnalyticsTypes;
  fireThreshold: number;
  smokeThreshold: number;
};
