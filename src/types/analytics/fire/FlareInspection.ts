import { FireSettings } from 'types/analytics/fire/Fire';
import { Point } from 'types/analyticsTypes';

export type MonitoringZone = {
  id: string | null;
  zoneRectangle: Point[];
};

export type FlareInspectionStreamData = {
  numberOfZones: number;
  numberOfZonesWithFire: number;
  numberOfZonesWithSmoke: number;
};

export interface FlareInspectionSettings extends FireSettings {
  monitoringZones: MonitoringZone[];
}
