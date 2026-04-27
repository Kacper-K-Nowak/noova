import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import { type AuthBadgeRequest, type AuthLoginRequest, get, post, userFetch } from '@/lib/fetch';
import type { UserTokenData } from '@/lib/dto';
import { useI18n } from 'vue-i18n';
import { errorAlert } from '@/lib/utils/alerts';
import { useManagerStore } from './ManagerStore';
import config from '@/config';

/** Wysłanie zapytania o autoryzację */
async function auth(data: AuthLoginRequest | AuthBadgeRequest): Promise<UserTokenData | null> {
  const token = await userFetch<string>('AuthToken', data);
  localStorage.setItem('intranet.jwt', token);

  return jwtParse(token);
}

/** Wysłanie zapytania o sesję */
async function checkAuth(): Promise<UserTokenData | null> {
  const token = await userFetch<string>('checkAuth');
  localStorage.setItem('intranet.jwt', token);

  return jwtParse(token);
}

/** Wysłanie zapytania o zmiane osobowości */
async function impersonateUserJwt(idUser: number, flag?: number | null): Promise<UserTokenData | null> {
  const token = await post<string>('/ItApi/impersonateJwt', { id: idUser, flag });
  localStorage.setItem('intranet.jwt', token);

  return jwtParse(token);
}

/** Wysłanie zapytania o logout (koniec sesji) */
async function logoutFromSession(): Promise<void> {
  await get('/LogoutJWT');
}

/** Parsowanie JWT */
function jwtParse(token: string): UserTokenData | null {
  if (!token) return null;

  const data = token.split('.')[1];

  if (!data) return null;

  const rawData = atob(data);

  return { ...JSON.parse(rawData.replaceAll('__', '.')) };
}

export const useUserStore = defineStore('userStore', () => {
  const managerStore = useManagerStore();
  const i18n = useI18n();

  const userData = ref<UserTokenData | null>(null);
  const isLoggedIn = ref(false);
  const isMod = ref(false);
  const initLogin = ref(true);

  const userPhoto = computed<string>(() => `${config.hostUrl}/baza/picture.php?id=${userData.value?.data.id}`);
  const userName = computed<string>(() => `${userData.value?.data.name} ${userData.value?.data.surname}`);

  initUser();

  async function initUser(): Promise<void> {
    const jwt = localStorage.getItem('intranet.jwt');

    if (jwt) {
      const user = jwtParse(jwt);
      setUserData(user);
    }

    if (!isLoggedIn.value) {
      await checkSession();
    }
  }

  async function checkSession(): Promise<boolean> {
    try {
      managerStore.showLoading++;
      const user = await checkAuth();
      setUserData(user);
    } catch (e) {
      return false;
    } finally {
      managerStore.showLoading--;
    }
    return isLoggedIn.value;
  }

  async function changeIdentity(idUser: number): Promise<void> {
    try {
      managerStore.showLoading++;
      const isImpersonating = userData.value?.data.impersonate;
      const user = await impersonateUserJwt(idUser, isImpersonating);
      setUserData(user);
    } catch (error) {
      errorAlert(error);
    } finally {
      managerStore.showLoading--;
    }
  }

  async function loginUser(credentials: { login: string; password: string }): Promise<void> {
    try {
      managerStore.showLoading++;
      const user = await auth({
        loginType: 'BASIC',
        ...credentials
      });
      setUserData(user);
    } catch (error) {
      errorAlert(error);
    } finally {
      managerStore.showLoading--;
    }
  }

  async function loginUserByBadge(badge: string): Promise<string | void> {
    let loginType: 'BASIC' | 'MIFARE' | 'UNIQUE' = 'MIFARE';
    if (/^[A-F0-9]{10}$/i.test(badge)) loginType = 'UNIQUE';
    else if (/^[A-F0-9]{8}$/i.test(badge)) loginType = 'MIFARE';
    else return i18n.t('auth.badge.invalid');

    try {
      managerStore.showLoading++;
      const user = await auth({ loginType, badge });
      setUserData(user);
    } catch (error) {
      errorAlert(error);
    } finally {
      managerStore.showLoading--;
    }
  }

  async function logoutSession(): Promise<void> {
    try {
      managerStore.showLoading++;
      await logoutFromSession();
      logout();
    } catch (error) {
      errorAlert(error);
    } finally {
      managerStore.showLoading--;
    }
  }

  function setUserData(user: UserTokenData | null): void {
    isLoggedIn.value = (user?.exp ?? 0) > Math.floor(Date.now() / 1000);
    if (!isLoggedIn.value) logout();
    userData.value = user;
    initLogin.value = false;
  }

  function logout(): void {
    userData.value = null;
    isLoggedIn.value = false;
    localStorage.removeItem('intranet.jwt');
  }

  return {
    initLogin,
    isLoggedIn,
    isMod,
    userData,
    userPhoto,
    userName,
    checkSession,
    changeIdentity,
    loginUser,
    loginUserByBadge,
    logoutSession
  };
});
