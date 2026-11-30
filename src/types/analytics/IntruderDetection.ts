import { AnalyticsTypes } from 'context/providers/AnalyticsProvider';
import { Zone } from 'types/analyticsTypes';

export type IntruderDetectionSettings = {
  type: AnalyticsTypes;
  intruderDetectionThreshold: number;
  inclusionZones: Zone[];
};

export type IntruderStreamData = {
  detectionConfidence: number;
  numberOfPeopleOnFrame: number;
  isIntrusionDetected: boolean;
};
