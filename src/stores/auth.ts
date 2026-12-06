
import { defineStore } from "pinia";
import type { User } from "@/types/user";
import { computed, ref } from "vue";
import {
  loginService,
  logoutService,
  registerService
} from "@/services/AuthService";
import type { SigninData } from "@/types/signin";
import type { SignupCredentials } from "@/types/signup";
import axios from "@/lib/axios";
import router from "@/router";
import { useNotifyAlertStore } from "./notifyAlert";

export const useAuthStore = defineStore('auth', () => {

  const user = ref<User | null>(null);
  const token = ref<string | null>(
    localStorage.getItem('social-network-token')
  );

  const authenticated = ref(false);
  const isInitialized = ref(false);
  const isLoading = ref(false);

  const isAuthenticated = computed(() => authenticated.value);
  const currentUser = computed(() => user.value);

  const getFullToken = computed(() => {
    return token.value ? `Bearer ${token.value}` : null;
  });

  const notifyAlertStore = useNotifyAlertStore();

  // LOGIN
  const loginUser = async (credentials: SigninData) => {
    try {
      const { data } = await loginService(credentials);

      token.value = data.token;
      user.value = data.user;
      authenticated.value = true;

      localStorage.setItem('social-network-token', data.token);

      return data;

    } catch (error: any) {
      notifyAlertStore.addNotification(
        "error",
        error.response?.data?.message || "Error al iniciar sesión"
      );
    }
  };

  // REGISTER
  const registerUser = async (credentials: SignupCredentials) => {
    try {
      const { data } = await registerService(credentials);

      token.value = data.token;
      user.value = data.user;
      authenticated.value = true;

      localStorage.setItem('social-network-token', data.token);

      return data;

    } catch (error: any) {
      notifyAlertStore.addNotification(
        "error",
        error.response?.data?.message || "Error al registrar usuario"
      );
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await logoutService();

    } catch (error: any) {
      notifyAlertStore.addNotification(
        "error",
        error.response?.data?.message || "Error al cerrar sesión"
      );

    } finally {
      user.value = null;
      token.value = null;
      authenticated.value = false;

      localStorage.removeItem('social-network-token');
      delete axios.defaults.headers.common['Authorization'];

      router.push({ name: 'SignIn' });
    }
  };

  // GET USER / ME
  const getUser = async () => {

    if (!token.value) {
      isInitialized.value = true;
      return;
    }

    isLoading.value = true;

    try {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`;
      const { data } = await axios.get('/api/me');

      user.value = data;
      authenticated.value = true;

    } catch (error: any) {

      if (error.response?.status === 401 ||
        error.response?.status === 403) {

        user.value = null;
        token.value = null;
        authenticated.value = false;

        localStorage.removeItem('social-network-token');
        delete axios.defaults.headers.common['Authorization'];

      } else {
        notifyAlertStore.addNotification(
          "error",
          "No se pudo comprobar tu sesión. Revisa tu conexión."
        );
      }

    } finally {
      isLoading.value = false;
      isInitialized.value = true;
    }
  };

  const goToMyProfile = () => {
    router.push({ name: 'Profile' });
  };

  return {
    user,
    token,
    authenticated,
    isLoading,
    isInitialized,
    currentUser,
    isAuthenticated,
    getFullToken,
    loginUser,
    registerUser,
    logout,
    goToMyProfile,
    getUser
  };
});
