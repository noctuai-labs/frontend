import { makeStyles } from '@material-ui/core';
import { addNewZone } from 'api/settingsApi';
import { AlertSeverity } from 'components/Alert/Toast';
import DialogBase from 'components/Dialog/Dialog';
import { useFormik } from 'formik';
import { Dispatch, SetStateAction, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { zoneValidationSchema } from 'validation/zoneValidationSchema';
import { ZoneForm } from 'views/SettingsView/MonitoringZonesSettings/ZoneForm';

type AddZoneDialogProps = {
  open: boolean;
  onClose: () => void;
  setFeedback: Dispatch<
    SetStateAction<{ open: boolean; status: AlertSeverity; msg: string }>
  >;
  fetchZones: () => void;
};

export type AddZoneValues = {
  name: string;
  description: string;
};

const initialValues = {
  name: '',
  description: '',
};

export const AddZoneDialog = ({
  setFeedback,
  fetchZones,
  ...props
}: AddZoneDialogProps) => {
  const { t } = useTranslation();
  const classes = useStyles();
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    props.onClose();
    formik.resetForm();
  };

  const formik = useFormik({
    initialValues,
    onSubmit: (values: AddZoneValues) => {
      setFeedback({ open: false, status: AlertSeverity.SUCCESS, msg: '' });
      setLoading(true);
      addNewZone(values)
        .then(() => {
          setLoading(false);
          fetchZones();
          handleClose();
          setFeedback({
            open: true,
            status: AlertSeverity.SUCCESS,
            msg: 'add-zone-success',
          });
        })
        .catch((error) => {
          setLoading(false);
          setFeedback({
            open: true,
            status: AlertSeverity.ERROR,
            msg: error.response.data.description
              ? error.response.data.description
              : 'general-error',
          });
        });
    },
    validationSchema: zoneValidationSchema,
  });

  return (
    <DialogBase
      title={t('settings.zones.add')}
      className={classes.dialog}
      id="add-zone-dialog"
      disabled={loading}
      onClose={handleClose}
      open={props.open}
    >
      <ZoneForm formik={formik} loading={loading} handleClose={handleClose} />
    </DialogBase>
  );
};

const useStyles = makeStyles(() => ({
  dialog: {
    maxWidth: '400px',
    minWidth: '350px',
  },
}));
