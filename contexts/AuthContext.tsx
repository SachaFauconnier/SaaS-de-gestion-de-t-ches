"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  authApi,
} from "@/lib/api";

type User = {
  id: string;
  email: string;
  name?: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;

  login: (
    email: string,
    password: string
  ) => Promise<void>;

  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;

  updateProfile: (
    data: {
      name?: string;
      email?: string;
      password?: string;
    }
  ) => Promise<void>;

  logout: () => Promise<void>;
};

const AuthContext =
  createContext<
    AuthContextType | undefined
  >(undefined);

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  // =====================
  // LOAD USER
  // =====================

  useEffect(() => {

    async function loadUser() {

      try {

// Le cookie HttpOnly sera envoyé automatiquement

        const response =
          await authApi.me();

        setUser(
          response.data.user
        );

      } catch {

        setUser(null);

      } finally {

        setLoading(false);
      }
    }

    loadUser();

  }, []);

  // =====================
  // LOGIN
  // =====================

  async function login(
    email: string,
    password: string
  ) {

    const response =
      await authApi.login(
        email,
        password
      );

    const user =
      response.data.user;

    setUser(user);
  }

  // =====================
  // REGISTER
  // =====================

  async function register(
    name: string,
    email: string,
    password: string
  ) {

    const response =
      await authApi.register(
        name,
        email,
        password
      );
    const user =
      response.data.user;

    setUser(user);
  }

  // =====================
  // UPDATE
  // =====================

  async function updateProfile(
    data: {
      name?: string;
      email?: string;
      password?: string;
    }
  ) {

    const response: any =
      await authApi.updateProfile(data);

    console.log(
      "UPDATE PROFILE =",
      JSON.stringify(response, null, 2)
    );

    setUser(
      response.data.user
    );
  }
  // =====================
  // LOGOUT
  // =====================

  async function logout() {

    await authApi.logout();

    setUser(null);
  }

  return (

    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        updateProfile,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>
  );
}

export function useAuth() {

  const context =
    useContext(AuthContext);

  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}