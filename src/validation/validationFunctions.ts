import * as Yup from 'yup';
import i18n from 'translations/i18n';

export const email = () =>
  Yup.string()
    .email(i18n.t('validation.invalid-email'))
    .required(i18n.t('validation.required-email'));

export const password = () =>
  Yup.string()
    .required(i18n.t('validation.required-password'))
    .matches(
      /^(?=.*[0-9])(?=.*[a-z-żźćńółęąś])(?=.*[A-Z-ŻŹĆŃÓŁĘĄŚ])(?=.*[*.!@#$%^&(){}[\]:;'"<>,.?/~`_+\-=|\\]).{8,}$/,
      i18n.t('validation.invalid-password')
    );
