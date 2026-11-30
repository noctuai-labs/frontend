import * as Yup from 'yup';
import i18n from 'translations/i18n';

export const editUserValidationSchema = () => {
  return Yup.object().shape({
    firstName: Yup.string().required(i18n.t('validation.required-field')),
    lastName: Yup.string().required(i18n.t('validation.required-field')),
  });
};
