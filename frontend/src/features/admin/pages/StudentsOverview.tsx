import { useUserContext } from "@/app/context/AuthContext";
import { DataTable } from "@/components/table-shadcn/data-table";
import { useUsersColumns } from "@/components/table-shadcn/users-columns";
import { Spinner } from "@/components/ui/spinner";
import { useGetAllUsers } from "@/shared/lib/react-query/queries&mutation";
import { useEffect, useState } from "react";

export default function StudentsOverview() {
  const [allUsers, setAllUsers] = useState([]);
  const { getAllUsers, isLoading } = useUserContext();
  useEffect(() => {
    async function getUsers() {
      setAllUsers((await getAllUsers()) || []);
    }
    getUsers();
  });
  const columns = useUsersColumns();

  if (isLoading)
    return (
      <div className="w-screen h-screen flex-center">
        <Spinner className="size-8" />
      </div>
    );
  return (
    <div className="p-5 w-full">
      <div className="flex-6 bg-card rounded-lg border border-gray-500/30 h-fit p-5">
        <DataTable
          columns={columns}
          data={allUsers}
          maxLine={10}
          filtersInput={[{ colName: "email", inputType: "normal" }]}
        />
      </div>
    </div>
  );
}
/*


    */
