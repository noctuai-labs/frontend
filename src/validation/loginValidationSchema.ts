import * as Yup from 'yup';
import i18n from 'translations/i18n';

export const loginValidationSchema = () => {
  return Yup.object().shape({
    email: Yup.string().email(i18n.t('validation.invalid-email')),
  });
};
