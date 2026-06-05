import { DataTable } from "@/components/table-shadcn/data-table";
import { useUsersColumns } from "@/components/table-shadcn/users-columns";
import { Spinner } from "@/components/ui/spinner";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function RecentStudents({ allUsers, isLoading }) {
  const { t } = useTranslation();
  const columns = useUsersColumns();
  if (isLoading) return <Spinner className="size-8 w-full " />;

  return (
    <div className="pt-2">
      <h3 className="flex items-center justify-between">
        <span className="text-xl font-medium">{t("recentStudents")}</span>
        <Link
          to="/admin/students"
          className="bg-popover px-3 border border-gray-500/20 rounded-lg font-medium cursor-pointer gap-2 flex items-center"
          dir="ltr"
        >
          {t("viewAll")}
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </Link>
      </h3>
      <div>
        <div className="container mx-auto pt-5">
          {allUsers && (
            <DataTable
              columns={columns}
              data={allUsers}
              filtersInput={[{ colName: "email", inputType: "normal" }]}
            />
          )}
        </div>
      </div>
    </div>
  );
}
