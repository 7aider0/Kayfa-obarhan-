import { ID, Query } from "appwrite";
import { account, appwriteConfig, avatar, tableDB } from "./config";
import type { INewUser } from "@/shared/types";
import type { UserType } from "@/features/user/types";

export async function CreateUserAccount(user: INewUser) {
  try {
    const newAccount = await account.create({
      userId: ID.unique(),
      email: user.email,
      password: user.password,
      name: user.firstName,
    });

    if (!newAccount) throw Error;

    const newUser = await CreateUserDB({ ...user, accountId: newAccount.$id });

    if (!newUser) throw Error;
    return newUser;
  } catch (error) {
    console.log("Creating Account Error " + error);
    return null;
  }
}

export async function CreateUserDB(user: INewUser) {
  try {
    const avatarURL = avatar.getInitials(user.firstName);
    const newUser = await tableDB.createRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.userId,
      rowId: ID.unique(),
      data: {
        fullName: user.firstName + " " + user.lastName,
        email: user.email,
        phone: user.phone,
        birthday: user.birthday,
        class: user.class,
        image: avatarURL,
        accountId: user.accountId,
      },
    });
    if (!newUser) throw Error;
    return newUser;
  } catch (error) {
    console.log("Creating User Error " + error);
    return null;
  }
}

export async function SignInAccount(email: string, password: string) {
  try {
    const session = await account.createEmailPasswordSession({
      email,
      password,
    });
    if (!session) throw Error;

    return session;
  } catch (error) {
    console.log("Sign In Error" + error);
    return null;
  }
}

export async function SignOutAccount() {
  try {
    const session = await account.deleteSession("current");
    return session;
  } catch (error) {
    console.log("Sign In Error " + error);
    return null;
  }
}

export async function getCurrentAccount() {
  try {
    const currentAccount = await account.get();
    if (!currentAccount) {
      console.error("No active account session found.");
      return null;
    }
    return currentAccount;
  } catch (error) {
    console.log("Error fetching current user:", error);
    return null;
  }
}

export async function getCurrentUser() {
  try {
    const currentAccount = await getCurrentAccount();
    if (currentAccount) {
      const currentUser = await tableDB.listRows({
        databaseId: appwriteConfig.databaseId,
        tableId: appwriteConfig.userId,
        queries: [Query.equal("accountId", currentAccount.$id)],
      });
      if (!currentUser || currentUser.rows.length === 0) {
        console.error("No user found with this account ID.");
      }
      return {
        currentUser: currentUser.rows[0],
        labels: currentAccount.labels,
      };
    }
  } catch (error) {
    console.log("Error fetching current user:", error);
    return null;
  }
}

export async function getAllUsers() {
  try {
    const users = await tableDB.listRows({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.userId,
    });
    if (users) return users;
    return null;
  } catch (error) {
    console.log("Error fetching all user:", error);
    return null;
  }
}

export async function updateUser(userId: string, data: Partial<UserType>) {
  try {
    const updatedUser = await tableDB.updateRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.userId,
      rowId: userId,
      data: data,
    });
    return updatedUser;
  } catch (error) {
    console.log("Error updating user :", error);
    return null;
  }
}
