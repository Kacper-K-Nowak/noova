/* eslint-disable no-unused-vars */
import type { AuthBadgeRequest } from './AuthBadgeRequest';
import config from '@/config';
import type { AuthLoginRequest } from './AuthLoginRequest';
import { FetchError } from './FetchError';
import type { HttpMethods } from './HttpMethods';
import { useUserStore } from '@/store/UserStore';
import { i18n } from '@/plugins/i18n';

function authHeader(): { Authorization: string } | void {
  const jwt = localStorage.getItem('intranet.jwt');

  if (jwt) {
    return { Authorization: 'Bearer ' + jwt };
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json();
  if (!response.ok) {
    const errCode = data?.errorCode ? `API_${data?.errorCode}` : `HTTP_${response.status}`;
    const errMsg = data?.errorMsg ?? response.statusText;
    throw new FetchError(errMsg, errCode);
  }
  return data as T;
}

async function isSessionValid(isAuth: boolean): Promise<boolean> {
  const userStore = useUserStore();
  const exp = userStore.userData?.exp ?? 0;
  if (!isAuth && exp < Date.now() / 1000) {
    return await userStore.checkSession();
  }
  return true;
}

async function fetchGetData<T>(url: string, data?: FetchGetParam, headers?: HeadersInit): Promise<T> {
  if (data) {
    const queryParams = [];
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`);
      }
    }
    url += `?${queryParams.join('&')}`;
  }
  return fetchData<T>(url, null, 'GET', headers);
}

async function fetchData<T>(url: string, data: unknown, method: HttpMethods, headers?: HeadersInit, auth: boolean = false): Promise<T> {
  const valid = await isSessionValid(auth);
  if (!valid) throw new FetchError(i18n.global.t('swal.noSession'), 'HTTP_403');

  const request: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      ...authHeader(),
      ...headers
    },
    mode: 'cors',
    cache: 'no-store'
  };
  if (data) {
    request.body = JSON.stringify(data);
  }

  const urlFull = new URL(url, config.hostUrl).href;
  const response = await fetch(urlFull, request);
  return handleResponse(response);
}

async function fileUpload<T>(url: string, data: FormData): Promise<T> {
  if (!(data instanceof FormData)) throw new Error('Błędny format wysyłanego pliku!');
  const request: RequestInit = {
    method: 'POST',
    headers: {
      ...authHeader()
    },
    mode: 'cors',
    cache: 'no-store',
    body: data
  };

  const urlFull = new URL(url, config.hostUrl).href;
  const response = await fetch(urlFull, request);
  return handleResponse(response);
}

type FetchGetParam = Record<string, string | number>;
type FetchMethod = <T>(url: string, data: unknown, headers?: HeadersInit) => Promise<T>;
type FetchFile = <T>(url: string, data: FormData) => Promise<T>;
type FetchUser = <T>(url: string, data?: AuthBadgeRequest | AuthLoginRequest) => Promise<T>;
type FetchGet = <T>(url: string, data?: FetchGetParam, headers?: HeadersInit) => Promise<T>;

export const get: FetchGet = (url: string, data?: FetchGetParam, headers?: HeadersInit) => fetchGetData(url, data, headers);

export const userFetch: FetchUser = (url: string, data?: AuthBadgeRequest | AuthLoginRequest) =>
  fetchData(url, data, 'POST', undefined, true);

export const file: FetchFile = (url: string, data: FormData) => fileUpload(url, data);

export const post: FetchMethod = (url: string, data: unknown, headers?: HeadersInit) => fetchData(url, data, 'POST', headers);
export const patch: FetchMethod = (url: string, data: unknown, headers?: HeadersInit) => fetchData(url, data, 'PATCH', headers);
export const put: FetchMethod = (url: string, data: unknown, headers?: HeadersInit) => fetchData(url, data, 'PUT', headers);
export const del: FetchMethod = (url: string, data: unknown, headers?: HeadersInit) => fetchData(url, data, 'DELETE', headers);
export const head: FetchMethod = (url: string, data: unknown, headers?: HeadersInit) => fetchData(url, data, 'HEAD', headers);
