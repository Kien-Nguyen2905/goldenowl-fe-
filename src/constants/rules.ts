export const SBD_MIN_LENGTH = 8;
export const SBD_MAX_LENGTH = 12;

export const SBD_REGEX = /^\d+$/;

export const SBD_ERRORS = {
  ONLY_DIGITS: 'Số báo danh chỉ chứa các chữ số.',
  INVALID_LENGTH: 'Số báo danh phải có độ dài từ 8 đến 12 ký tự.',
  REQUIRED: 'Vui lòng nhập Số báo danh.',
} as const;
