import { envConfig } from './envConfig';

export class HttpRespone<T> {
  data: T;
  statusCode: number;
  success: boolean;
  message: string;
  error: string;
  total: number;

  constructor(
    data: T,
    statusCode: number,
    message: string,
    success: boolean,
    error: string,
    total: number
  ) {
    this.data = data;
    this.statusCode = statusCode;
    this.message = message;
    this.success = success;
    this.error = error;
    this.total = total;
  }
}

export const token = {
  getTokens: ({ bearer = false }) => ({
    accessToken: ` ${bearer ? 'Bearer ' : ''} ${localStorage.getItem('accessToken')}`,
    refreshToken: ` ${bearer ? 'Bearer ' : ''} ${localStorage.getItem('refreshToken')}`,
  }),
  removeTokens: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
};

const getHeader = (type: 'file' | 'json' = 'json', tokenCustom: string) => {
  const headers = new Headers();
  if (type == 'json') {
    headers.append('Content-Type', type == 'json' ? 'application/json' : 'multipart/form-data');
  }

  if (!tokenCustom) {
    headers.append(
      'Authorization',
      token.getTokens({ bearer: true }).accessToken ||
        'caresoftLgEg0z2ljbx79Bx0reJW5p84uFmpvQmRxlhp3WqONHXAN3Oa2t1hEjYZ'
    );
  } else {
    headers.append('Authorization', 'Bearer ' + tokenCustom);
  }

  return headers;
};

export const http = {
  request: async <T>({
    url,
    type = 'json',
    method,
    body = undefined,
    log,
    tokenCustom = '',
  }: {
    url: string;
    type?: 'file' | 'json';
    method: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH';
    body?: FormData | { [key: string]: any } | undefined;
    log?: boolean;
    tokenCustom?: string;
  }): Promise<HttpRespone<T>> => {
    const apiUrl = envConfig.BE_URL_LOCAL;
    return await fetch(`${apiUrl}${url}`, {
      method,
      headers: getHeader(type, tokenCustom),
      body:
        method == 'GET'
          ? undefined
          : body instanceof FormData
            ? (body as FormData)
            : JSON.stringify(body),
      redirect: 'follow',
    })
      .then((res) => res.json())
      .catch((error) => {
        if (log) {
          console.error('HTTP REQUEST Error:', error);
        }
        throw error;
      });
  },
};
