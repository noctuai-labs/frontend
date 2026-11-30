export type UpdateAlarmingSettingsDTO = {
  videoCapturePaddingTimeSeconds: number;
  dataRetentionTimeDays: number;
};
export type ZoneDTO = {
  name: string;
  description?: string;
};

export type CameraZone = {
  id: string;
  name: string;
  description: string;
  taggedStreams: { streamId: string; streamName: string }[];
};
