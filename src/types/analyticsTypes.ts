import {
  FireSmokeSettings,
  FireSmokeStreamData,
} from 'types/analytics/fire/FireSmoke';
import {
  FallDetectionSettings,
  FallStreamData,
} from 'types/analytics/FallDetection';
import { PPESettings, PPEStreamData } from 'types/analytics/PPE';
import {
  FlareInspectionSettings,
  FlareInspectionStreamData,
} from 'types/analytics/fire/FlareInspection';
import {
  IntruderDetectionSettings,
  IntruderStreamData,
} from 'types/analytics/IntruderDetection';

export type Point = { x: number; y: number };

export type Zone = {
  points: { x: number; y: number }[];
};

export type DetectionArea = { x: number; y: number }[];

export type EventTimers = {
  delayTimeSeconds: number;
  alarmingSettings: {
    isEnabled: boolean;
    nextEventCooldownSeconds: number;
  };
  reportingSettings: {
    isEnabled: boolean;
    analysedTimeFrameSeconds: number;
    cumulativeEventOccurrenceTime: number;
    analysisIntervalSeconds: number;
  };
};

export type AnalyticsSettings =
  | FireSmokeSettings
  | FallDetectionSettings
  | PPESettings
  | FlareInspectionSettings
  | IntruderDetectionSettings;

export type AnalyticsMetaData =
  | FireSmokeStreamData
  | FallStreamData
  | PPEStreamData
  | FlareInspectionStreamData
  | IntruderStreamData;
