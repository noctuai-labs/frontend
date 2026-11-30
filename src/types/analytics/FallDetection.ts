import { AnalyticsTypes } from 'context/providers/AnalyticsProvider';
import { Zone } from 'types/analyticsTypes';

export type FallDetectionSettings = {
  type: AnalyticsTypes;
  detectorThreshold: number;
  threshold: number;
  exclusionZones: Zone[];
  inclusionZones: Zone[];
};

export type FallStreamData = {
  fallConfidence: number;
  isFallDetected: boolean;
  numberOfPeopleOnFrame: number;
};
