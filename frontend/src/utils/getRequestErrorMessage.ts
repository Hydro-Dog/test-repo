import axios from 'axios';

type ErrorResponse = {
  message?: string | string[];
};

export function getRequestErrorMessage(error: unknown) {
  if (!axios.isAxiosError<ErrorResponse>(error)) {
    return null;
  }

  const message = error.response?.data?.message;

  if (Array.isArray(message)) {
    return message.join(', ');
  }

  if (typeof message === 'string' && message.trim()) {
    return message;
  }

  return null;
}
