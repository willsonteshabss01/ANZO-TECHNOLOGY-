import { PreferredContactMethod, RequestType, TranslationSchema } from '@/src/translations';
import { isValidEmail, isValidPhone } from '@/src/utils/formatters';

export interface RequestFormValues {
  requestType: RequestType;
  fullName: string;
  phone: string;
  email: string;
  organization: string;
  category: string;
  extraDetail: string;
  description: string;
  preferredContact: PreferredContactMethod;
}

export type RequestFormErrors = Partial<Record<keyof RequestFormValues, string>>;

export function validateRequestForm(
  values: RequestFormValues,
  validationMessages: TranslationSchema['requestPage']['validation']
): RequestFormErrors {
  const errors: RequestFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = validationMessages.fullNameRequired;
  }

  if (!values.phone.trim()) {
    errors.phone = validationMessages.phoneRequired;
  } else if (!isValidPhone(values.phone)) {
    errors.phone = validationMessages.phoneInvalid;
  }

  if (!values.email.trim()) {
    errors.email = validationMessages.emailRequired;
  } else if (!isValidEmail(values.email)) {
    errors.email = validationMessages.emailInvalid;
  }

  if (!values.category.trim()) {
    errors.category = validationMessages.categoryRequired;
  }

  const trimmedDescription = values.description.trim();
  if (!trimmedDescription) {
    errors.description = validationMessages.descriptionRequired;
  } else if (trimmedDescription.length < 20) {
    errors.description = validationMessages.descriptionTooShort;
  }

  return errors;
}
