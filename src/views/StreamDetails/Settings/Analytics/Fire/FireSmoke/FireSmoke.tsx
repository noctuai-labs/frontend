import { Dispatch, SetStateAction, useState } from 'react';
import { makeStyles, Divider, Typography } from '@material-ui/core';
import { DetectionArea, EventTimers } from 'types/analyticsTypes';
import { FireSmokeSettings } from 'types/analytics/fire/FireSmoke';
import { FireThresholds } from 'views/StreamDetails/Settings/Analytics/Fire/FireThresholds';
import { useResizeDetector } from 'react-resize-detector';
import { Trans } from 'react-i18next';
import { layerOffset } from 'components/KonvaShapes/constants';
import { AlarmingModeSettings } from 'views/StreamDetails/Settings/AlarmingModeSettings';
import { ReportingModeSettings } from 'views/StreamDetails/Settings/ReportingModeSettings';
import { JPGPreviewWithFetch } from 'views/StreamDetails/Preview/JPGPreviewWithFetch';
import RectangleWithRatio from 'components/KonvaShapes/RectangleWithRatio/RectangleWithRatio';
import { useStreamData } from 'context/providers/StreamDataProvider';

export type FireSmokeProps = {
  settings: FireSmokeSettings;
  setSettings: Dispatch<SetStateAction<FireSmokeSettings>>;
  eventTimers: EventTimers;
  setEventTimers: Dispatch<SetStateAction<EventTimers>>;
};

export const FireSmoke = ({
  settings,
  setSettings,
  eventTimers,
  setEventTimers,
}: FireSmokeProps) => {
  const classes = useStyles();
  const { width, height, ref } = useResizeDetector();
  const { vpaStreamId } = useStreamData();
  const [previewLoading, setPreviewLoading] = useState(true);

  const videSizeDetermined = width && height;

  const detectionAreaState = {
    detectionArea: settings.roi,
    setDetectionArea: (roi: DetectionArea) =>
      setSettings({ ...settings, roi: roi }),
  };

  return (
    <>
      <div className={classes.firstRow}>
        <div className={classes.previewWithZones}>
          <Typography variant="body2" className={classes.intro}>
            <Trans i18nKey="stream-settings.monitoring-zone-intro" />
          </Typography>
          {videSizeDetermined && !previewLoading && (
            <div className={classes.konvaShape}>
              <RectangleWithRatio
                width={width}
                height={height}
                detectionAreaState={detectionAreaState}
              />
            </div>
          )}
          <JPGPreviewWithFetch
            ref={ref}
            className={classes.preview}
            previewLoading={previewLoading}
            setPreviewLoading={setPreviewLoading}
            streamId={vpaStreamId}
          />
        </div>
        <div className={classes.thresholdsColumn}>
          <FireThresholds settings={settings} setSettings={setSettings} />
        </div>
      </div>
      <Divider className={classes.divider} />
      <div className={classes.secondRow}>
        <AlarmingModeSettings
          eventTimers={eventTimers}
          setEventTimers={setEventTimers}
          className={classes.alarmingSettings}
        />
        <ReportingModeSettings
          eventTimers={eventTimers}
          setEventTimers={setEventTimers}
        />
      </div>
    </>
  );
};

const useStyles = makeStyles((theme) => ({
  thresholdsColumn: {
    maxWidth: '400px',
    minWidth: '300px',
    flexGrow: 1,
  },
  previewWithZones: {
    flex: 2,
    maxWidth: '1400px',
    marginBottom: theme.spacing(4),
  },
  konvaShape: {
    position: 'absolute',
    zIndex: 10,
  },
  preview: {
    marginLeft: `${layerOffset}px`,
    marginTop: `${layerOffset}px`,
  },
  intro: {
    marginLeft: `${layerOffset}px`,
  },
  firstRow: {
    display: 'flex',
    marginTop: theme.spacing(3),
  },
  secondRow: {
    display: 'flex',
  },
  alarmingSettings: {
    marginRight: theme.spacing(6),
  },
  divider: {
    marginBottom: theme.spacing(4),
    backgroundColor: theme.palette.grey[400],
    maxWidth: '1800px',
  },
}));
