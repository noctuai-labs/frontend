import * as Yup from 'yup';
import i18n from 'translations/i18n';

export const zoneValidationSchema = () => {
  return Yup.object().shape({
    name: Yup.string().required(i18n.t('validation.required-field')),
    description: Yup.string(),
  });
};
