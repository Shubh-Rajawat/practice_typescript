export type OTPType = {
  code: string;
  pendingLoginId: string;
};

export type SendOTPType = {
  type: string | 'phone' | 'email';
  phoneNumber?: string;
  emailAddress?: string;
  preEnrollmentTempId?: string;
  phoneNumberKey?: string;
  maskedPhoneNumberKey?: string;
};

export type VerifyOTPType = {
  type?: string | 'phone' | 'email';
  phoneNumber?: string;
  emailAddress?: string;
  code: string;
  preEnrollmentTempId: string;
  phoneNumberKey?: string;
  maskedPhoneNumberKey?: string;
};

export type SkipVerificationCodeWithExisting = {
  preEnrollmentTempId: string;
  phoneNumber?: string;
  selfie: string;
  phoneNumberKey?: string;
};
