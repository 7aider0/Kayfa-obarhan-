import { Client, Account,Storage, Avatars, TablesDB} from "appwrite";
import {Users } from 'node-appwrite';
export const appwriteConfig = {
  projectId: import.meta.env.VITE_APPWRITE_PROJECT_ID,
  endPoint: import.meta.env.VITE_APPWRITE_ENDPOINT,
  acountId: import.meta.env.VITE_APPWRITE_ACCOUNT_ID,
  databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
  storageId: import.meta.env.VITE_APPWRITE_STORAGE_ID,
  userId: import.meta.env.VITE_APPWRITE_USERS_COLLECTION_ID,
};

export const client = new Client()
  .setEndpoint(appwriteConfig.endPoint)
  .setProject(appwriteConfig.projectId);
export const account = new Account(client);
export const tableDB = new TablesDB(client);
export const storage = new Storage(client);
export const avatar = new Avatars(client);
const users = new Users(client);
