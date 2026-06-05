import type { IContext_User_State } from "@/shared/types";
import { createContext, useContext } from "react";

export const INITIAL_USER_STATE: IContext_User_State = {
  user: null,
  token: "",
  setUser: () => {},
  isLoading: false,
  signInAccount: async () => null,
  signUpAccount: async () => null,
  SignOutSession: async () => false,
  updateUser: async () => null,
  getAllUsers: async () => null,
};

export const UserContext =
  createContext<IContext_User_State>(INITIAL_USER_STATE);

export const useUserContext = () => useContext(UserContext);
