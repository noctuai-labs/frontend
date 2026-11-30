import {
  makeStyles,
  Checkbox,
  FormControlLabel,
  CheckboxProps,
} from '@material-ui/core';
import clsx from 'clsx';
import { useAuth } from 'context/providers/AuthProvider';

type CheckboxWithLabelProps = CheckboxProps & {
  label: string;
  labelClassName?: string;
};

const CheckboxWithLabel = ({
  label,
  className,
  labelClassName,
  ...props
}: CheckboxWithLabelProps) => {
  const classes = useStyles();
  const { isGuest } = useAuth();

  return (
    <FormControlLabel
      className={className}
      control={<Checkbox color="primary" {...props} disabled={isGuest} />}
      label={label}
      classes={{ label: clsx(labelClassName, classes.label) }}
    />
  );
};

const useStyles = makeStyles(() => ({
  label: {
    fontWeight: 400,
  },
}));

export default CheckboxWithLabel;
