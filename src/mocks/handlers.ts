// eslint-disable-next-line
import { rest } from 'msw';
import { apiAddress } from 'api/config/interceptors';
import {
  PPESettingsResponse,
  fallDetectionMetaData,
  fireTunnelMetaData,
  ppeMetadata,
  flareInspectionMetaData,
  intruderDetectionMetaData,
  settingsResponse,
  FlareInspectionSettingsResponse,
  FallDetectionSettingsResponse,
  FireSmokeSettingsResponse,
  alarmingSettingsResponse,
  tagsResponse,
  tagResponse,
  IntruderDetectionSettingsResponse,
} from 'mocks/mocks';

export const handlers = [
  rest.get(`${apiAddress}/api/available-analytics`, (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        availableAnalyticsLicenses: {
          FallDetection: 1,
          FireSmoke: 0,
          FlareInspection: 5,
          PPE: 10,
          IntruderDetection: 3,
        },
      })
    );
  }),
  rest.get(`${apiAddress}/api/stream`, (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: '0556c985-5e62-4742-8213-bfb933c41051',
          vpaStreamId: '1',
          name: 'ul. Kucharski2',
          enabled: true,
          url: 'rtsp://10.2.0.4:8555/fire-04',
          username: 'noctuai',
          passwordExists: true,
          status: 'CONNECTED',
          enabledAnalytics: ['FallDetection', 'FireSmoke'],
          assignedTags: [
            {
              id: '73309990-d942-47ff-a2ef-db382b630e5c',
              name: 'Tag 1',
              description: 'description',
            },
          ],
        },
        {
          id: 'c9dcb7c3-7e96-46c8-9b28-74781a7d12c2',
          vpaStreamId: '2',
          name: 'ul. Słowik',
          enabled: true,
          url: 'rtsp://10.2.0.4:8555/fire-04',
          username: 'noctuai',
          passwordExists: true,
          status: 'CONNECTED',
          enabledAnalytics: ['FallDetection', 'PPE'],
          assignedTags: [
            {
              id: '73309990-d942-47ff-a2ef-db382b630e5c',
              name: 'Tag 2',
              description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
            },
          ],
        },
        {
          id: 'fa2a64e8-aabd-441f-9cd4-2332a68fc213',
          vpaStreamId: '3',
          name: 'ul. Sosnowski',
          enabled: true,
          url: 'rtsp://10.2.0.4:8555/fire-04',
          username: 'noctuai',
          passwordExists: true,
          status: 'CONNECTED',
          enabledAnalytics: [],
          assignedTags: [],
        },
        {
          id: 'd4fa14f9-ea52-4eab-b99f-774eef419243',
          vpaStreamId: '4',
          name: 'Ut sint ex et est fugiat velit quia sint',
          enabled: true,
          url: 'rtsp://10.2.0.4:8555/fire-04',
          username: 'noctuai',
          passwordExists: true,
          status: 'CONNECTED',
          enabledAnalytics: [
            'FallDetection',
            'FlareInspection',
            'IntruderDetection',
          ],
          assignedTags: [],
        },
      ])
    );
  }),
  rest.get(`${apiAddress}/api/stream/:streamId`, (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        id: '0556c985-5e62-4742-8213-bfb933c41051',
        vpaStreamId: '1',
        name: 'ul. Kucharski2',
        enabled: true,
        url: 'rtsp://10.2.0.4:8555/fire-04',
        username: 'noctuai',
        passwordExists: true,
        status: 'CONNECTED',
        enabledAnalytics: [
          'FallDetection',
          'FireSmoke',
          'IntruderDetection',
          'PPE',
        ],
      })
    );
  }),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/FireSmoke/metadata`,
    (req, res, ctx) => res(ctx.status(200), ctx.json(fireTunnelMetaData))
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/FallDetection/metadata`,
    (req, res, ctx) => {
      return res(ctx.status(200), ctx.json(fallDetectionMetaData));
    }
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/PPE/metadata`,
    (req, res, ctx) => res(ctx.status(200), ctx.json(ppeMetadata))
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/FlareInspection/metadata`,
    (req, res, ctx) => res(ctx.status(200), ctx.json(flareInspectionMetaData))
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/IntruderDetection/metadata`,
    (req, res, ctx) => res(ctx.status(200), ctx.json(intruderDetectionMetaData))
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/:analyticsType/settings`,
    (req, res, ctx) => {
      return res(ctx.status(200), ctx.json(settingsResponse));
    }
  ),
  rest.put(
    `${apiAddress}/api/stream/:streamId/analytics/:analyticsType/settings`,
    (req, res, ctx) => {
      return res(ctx.status(200), ctx.json(settingsResponse));
    }
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/PPE`,
    (req, res, ctx) => {
      return res(ctx.status(200), ctx.json(PPESettingsResponse));
    }
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/FlareInspection`,
    (req, res, ctx) => {
      return res(ctx.status(200), ctx.json(FlareInspectionSettingsResponse));
    }
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/FireSmoke`,
    (req, res, ctx) => {
      return res(ctx.status(200), ctx.json(FireSmokeSettingsResponse));
    }
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/FallDetection`,
    (req, res, ctx) => {
      return res(ctx.status(200), ctx.json(FallDetectionSettingsResponse));
    }
  ),
  rest.get(
    `${apiAddress}/api/stream/:streamId/analytics/IntruderDetection`,
    (req, res, ctx) => {
      return res(ctx.status(200), ctx.json(IntruderDetectionSettingsResponse));
    }
  ),
  rest.put(`${apiAddress}/api/stream/:streamId/analytics`, (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(FireSmokeSettingsResponse));
  }),
  rest.patch(
    `${apiAddress}/api/stream/:streamId/analytics/:analyticsType`,
    async (req, res, ctx) => {
      return res(ctx.delay(1000), ctx.status(200));
    }
  ),
  rest.get(`${apiAddress}/api/settings`, (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(alarmingSettingsResponse));
  }),
  rest.put(`${apiAddress}/api/settings`, (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(alarmingSettingsResponse));
  }),
  rest.get(`${apiAddress}/api/tags`, (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(tagsResponse));
  }),
  rest.post(`${apiAddress}/api/tags`, (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(tagsResponse));
  }),
  rest.get(`${apiAddress}/api/tags/:tagId`, (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(tagResponse));
  }),
  rest.put(`${apiAddress}/api/tags/:tagId`, (req, res, ctx) => {
    return res(ctx.status(204));
  }),
  rest.delete(`${apiAddress}/api/tags/:tagId`, (req, res, ctx) => {
    return res(ctx.status(204));
  }),
];
