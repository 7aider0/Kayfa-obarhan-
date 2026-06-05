import {useQuery,} from "@tanstack/react-query"
import { QUERY_KEYS } from "./queryKeys"
import {getAllUsers } from "../appwrite/api"

export const useGetAllUsers = () => {
    return useQuery({
        queryKey:[QUERY_KEYS.GET_ALL_USERS],
        queryFn: getAllUsers
    })
}
