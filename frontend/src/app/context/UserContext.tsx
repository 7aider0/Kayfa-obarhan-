import React, { useEffect, useState } from "react";
import { UserContext } from "./AuthContext";
import {
  type IContext_User,
  type IContext_User_State,
} from "../../shared/types/index";

import { toast } from "sonner";

export default function UserContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<IContext_User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true); // true while restoring session
  const [token, setToken] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(false);
  useState<{ taskId: string; xp: number }[]>();
  async function getUserData(token: string) {
    const res = await fetch(
      `${import.meta.env.VITE_STRAPI_URL}/api/users/me?populate[role]=*&populate[user_task_progresses][populate]=*`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );
    const data = await res.json();
    if (!res.ok) {
      return null;
    }
    console.log(data);

    return {
      id: data.id,
      documentId: data.documentId,
      isAdmin: data.role?.name === "Admin" ? true : false,
      fullName: data.fullName,
      email: data.email,
      image: data.image,
      birthday: data.birthday,
      class: data.class,
      phone: data.phone,
      address: data.address,
      userTaskProgresses:
        data.user_task_progresses
          ?.filter((el) => el.publishedAt)
          .map((el) => ({
            taskId: el.task?.documentId,
            xp: el.xpEarned,
          })) || [],
    };
  }
  async function updateUser(user: IContext_User, token: string) {
    /*const currentUser = JSON.parse(
      localStorage.getItem("user") || "",
    ) as IContext_User;

    if (user.id !== currentUser.id) {
      toast.error("You don't have the permission to update another user");
    }*/
    const res = await fetch(
      `${import.meta.env.VITE_STRAPI_URL}/api/users/${user.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fullName: user.fullName,
          email: user.email,
          image: user.image,
          birthday: user.birthday,
          class: user.class,
          phone: user.phone,
          address: user.address || "",
          password: user.password,
        }),
      },
    );
    const data = await res.json();
    if (!res.ok) {
      toast.error("Update user data failed", {
        description: data?.error?.message,
      });
      return null;
    }
    const currentUser = await getUserData(token);
    setUser(currentUser);
    return currentUser;
  }

  useEffect(() => {
    const savedToken = localStorage.getItem("jwt");
    const savedUser = localStorage.getItem("user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (token) {
      getUserData(token).then((userData) => {
        setUser(userData || null);
      });
    }
  }, [refresh, token]);

  useEffect(() => {
    if (token) {
      localStorage.setItem("jwt", token);
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("jwt");
      localStorage.removeItem("user");
    }
  }, [token, user]);

  async function signInAccount(identifier: string, password: string) {
    try {
      setIsLoading(true);

      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/auth/local`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            identifier,
            password,
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error("Login failed", {
          description: data?.error?.message,
        });

        return null;
      }

      setToken(data.jwt);
      const userData: IContext_User | null = await getUserData(data.jwt);
      setUser(userData || null);

      toast.success("Login successful", {
        description: "Redirecting to your dashboard...",
      });
      return userData;
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error("Login failed", {
          description: error.message,
        });
        console.log(error);
      }
      return null;
    } finally {
      setIsLoading(false);
    }
  }

  async function signUpAccount(user: IContext_User) {
    try {
      setIsLoading(true);
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/auth/local/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: user.fullName.split(" ")[0] + Date.now(),
            email: user.email,
            password: user.password,
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error("Sign Up failed, please try again", {
          description: data?.error?.message,
        });
        return null;
      }

      const userData: IContext_User | null = await updateUser(
        { ...user, id: data.user.id },
        data.jwt,
      );

      if (!userData) {
        toast.error("Sign Up failed, please try again", {
          description: data?.error?.message,
        });
        return null;
      }

      setToken(data.jwt);
      setUser(userData);

      toast.success("Account created successfully", {
        description: "Welcome! Redirecting to your dashboard...",
      });
      return userData;
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error("Something went wrong. Please try again.", {
          description: error.message,
        });
        console.log(error);
      }
      return null;
    } finally {
      setIsLoading(false);
    }
  }

  function SignOutSession() {
    setToken(null);
    setUser(null);
  }
  async function getAllUsers() {
    if (user?.isAdmin) {
      const res = await fetch(
        `${import.meta.env.VITE_STRAPI_URL}/api/users/?populate[role]=*&populate[user_task_progresses][populate]=*`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
      if (!res.ok) {
        return null;
      }
      return data;
    }
  }
  const userState: IContext_User_State = {
    user,
    token,
    setUser,
    isLoading,
    signInAccount,
    signUpAccount,
    SignOutSession,
    updateUser,
    setRefresh,
    getAllUsers,
  };
  return (
    <UserContext.Provider value={userState}>{children}</UserContext.Provider>
  );
}
