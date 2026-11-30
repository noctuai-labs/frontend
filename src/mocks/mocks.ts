export const PPESettingsResponse = {
  type: 'PPE',
  detectorThreshold: 0.5,
  vestThreshold: 0.5,
  hardHatThreshold: 0.5,
  inclusionZones: [
    {
      points: [
        {
          x: 0,
          y: 0,
        },
        {
          x: 1,
          y: 0,
        },
        {
          x: 1,
          y: 1,
        },
        {
          x: 0,
          y: 1,
        },
      ],
    },
  ],
  exclusionZones: [],
  trackedItems: {
    isVestTracked: true,
    isHardHatTracked: true,
  },
};

export const FlareInspectionSettingsResponse = {
  type: 'FlareInspection',
  fireThreshold: 0.1,
  smokeThreshold: 0.1,
  monitoringZones: [
    {
      id: '1',
      zoneRectangle: [
        { x: 0.2, y: 0.2 },
        { x: 0.8, y: 0.8 },
      ],
    },
  ],
};

export const FireSmokeSettingsResponse = {
  type: 'FireSmoke',
  fireThreshold: 0.1,
  smokeThreshold: 0.1,
  roi: [
    { x: 0, y: 0 },
    { x: 1, y: 1 },
  ],
};

export const FallDetectionSettingsResponse = {
  type: 'FallDetection',
  detectorThreshold: 0.1,
  threshold: 0.1,
  inclusionZones: [
    {
      points: [
        {
          x: 0,
          y: 0,
        },
        {
          x: 1,
          y: 0,
        },
        {
          x: 1,
          y: 1,
        },
        {
          x: 0,
          y: 1,
        },
      ],
    },
  ],
  exclusionZones: [],
};

export const IntruderDetectionSettingsResponse = {
  type: 'IntruderDetection',
  intruderDetectionThreshold: 0.5,
  inclusionZones: [
    {
      points: [
        {
          x: 0,
          y: 0,
        },
        {
          x: 0.5,
          y: 0,
        },
        {
          x: 0.5,
          y: 1,
        },
        {
          x: 0,
          y: 1,
        },
      ],
    },
  ],
};

export const FlareInspectionSettingsUpdated = {
  type: 'FlareInspection',
  fireThreshold: 0.1,
  smokeThreshold: 0.1,
  monitoringZones: [
    {
      id: '1',
      zoneRectangle: [
        { x: 0.2, y: 0.2 },
        { x: 0.8, y: 0.8 },
      ],
    },
    {
      id: '2',
      zoneRectangle: [
        { x: 0.1, y: 0.1 },
        { x: 0.6, y: 0.6 },
      ],
    },
  ],
};

export const settingsResponse = {
  delayTimeSeconds: 20,
  alarmingSettings: {
    isEnabled: true,
    nextEventCooldownSeconds: 10,
  },
  reportingSettings: {
    isEnabled: false,
    analysedTimeFrameSeconds: 600,
    cumulativeEventOccurrenceTime: 0.5,
    analysisIntervalSeconds: 600,
  },
};

export const fireTunnelMetaData = {
  isFireDetected: true,
  fireConfidence: 0.0378,
  isSmokeDetected: true,
  smokeConfidence: 0.0527,
};

export const fallDetectionMetaData = {
  isFallDetected: true,
  fallConfidence: 0.8378,
  numberOfPeopleOnFrame: 1,
};

export const ppeMetadata = {
  numberOfMissingVests: 0,
  numberOfMissingHelmets: 0,
  numberOfPeopleOnFrame: 10,
};

export const flareInspectionMetaData = {
  numberOfZones: 5,
  numberOfZonesWithFire: 2,
  numberOfZonesWithSmoke: 1,
};

export const intruderDetectionMetaData = {
  detectionConfidence: 0.345,
  numberOfPeopleOnFrame: 1,
  isIntrusionDetected: true,
};

export const alarmingSettingsResponse = {
  videoCapturePaddingTimeSeconds: 1,
  dataRetentionTimeDays: 1,
};

export const tagsResponse = {
  tags: [
    {
      id: '1',
      name: 'test tet 56 456 457 6 7 6 58 ugiug',
      description:
        'długi opis jakiejś strefy uiuihuuierht t ertireoyhtrhioy ertry67',
      taggedStreams: [],
    },
    {
      id: '2',
      name: 'test2',
      description: '',
      taggedStreams: [],
    },
  ],
};

export const tagResponse = {
  id: '1',
  name: 'test',
  description: 'test',
};
