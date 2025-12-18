import Sdk from 'casdoor-js-sdk';

const tokenName = import.meta.env.VITE_TOKEN_NAME || '';
const serverUrl = import.meta.env.VITE_SERVER_URL || '';
const clientId = import.meta.env.VITE_CLIENT_ID || '';
const appName = import.meta.env.VITE_APP_NAME || '';
const organizationName = import.meta.env.VITE_ORGANIZATION_NAME || '';
const redirectPath = import.meta.env.VITE_REDIRECT_PATH || '';

const sdkConfig = {
  serverUrl,
  clientId,
  appName,
  organizationName,
  redirectPath
};

export const isLoggedIn = (): boolean => {
  const token = localStorage.getItem(tokenName);
  return token !== null && token.length > 0;
};

export const setToken = (token: string): void => {
  localStorage.setItem(tokenName, token);
};

export const getToken = (): string => {
  return localStorage.getItem(tokenName) || '';
};

export const goToLink = (link: string): void => {
  window.location.href = link;
};

export const getRedirectUrl = (): Promise<Record<string, string>> => {
  return fetch(`${serverUrl}/api/redirect-url`, {
    method: 'GET',
  }).then((res) => res.json());
};

export const getUserinfo = (): Promise<Record<string, string>> => {
  return fetch(`${serverUrl}/api/userinfo`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${localStorage.getItem(tokenName)}`,
    },
  }).then((res) => res.json());
};

export const logout = (): void => {
  localStorage.removeItem(tokenName);
  goToLink('/');
};

export const CasdoorSDK = new Sdk(sdkConfig);
