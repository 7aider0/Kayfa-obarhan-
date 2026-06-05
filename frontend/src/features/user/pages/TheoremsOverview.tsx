import { useTheoremContext } from "@/app/context/TheoremContext";
import TheoremsCard from "../components/TheoremsCard";
import { useUserContext } from "@/app/context/AuthContext";
import TheoremCardAdd from "@/features/admin/components/TheoremCardAdd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/table-shadcn/data-table";
import { useTheoremsColumns } from "@/components/table-shadcn/theorems-columns";
import { categoryTheorem, StatusTheorem } from "@/shared/constants";
import KPIsTheoremStatus from "@/features/admin/components/KPIsTheoremStatus";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function TheoremsOverview() {
  const { theoremsData } = useTheoremContext();
  const { user } = useUserContext();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const theoremsColumns = useTheoremsColumns();
  console.log(theoremsData);
  return (
    <>
      <div className="flex-1 sm:px-6 sm:py-5 max-sm:p-2 pr-0">
        <div className="p-2">
          <h1 className="sm:text-2xl max-sm:text-2xl font-medium mb-2">
            {t("exploreMathTheorems")}
          </h1>
          <div className="flex justify-between">
            <p className="sm:text-base max-sm:text-base text-gray-500 font-medium max-sm:mb-3">
              {t("selectTheorem")}
            </p>
            {user?.isAdmin && (
              <button
                className="text-white py-2 px-4 bg-[#3b75df] rounded-lg cursor-pointer flex items-center gap-1 hover:bg-[#2e67d0]"
                onClick={() => navigate(`/admin/createTheorem`)}
              >
                <FontAwesomeIcon icon={faPlus} />
                <span>{t("createTheorem")}</span>
              </button>
            )}
          </div>
        </div>
        <div className="">
          {user?.isAdmin ? (
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-30 box-border! ml-7! bg-transparent!">
                <TabsTrigger
                  value="overview"
                  className="text-base px-4 py-1 cursor-pointer box-border!"
                >
                  {t("overview")}
                </TabsTrigger>
                <TabsTrigger
                  value="details"
                  className="text-base px-4 py-1 cursor-pointer box-border!"
                >
                  {t("details")}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                {" "}
                <div className="sm:mt-5 grid grid-cols-4 gap-5">
                  {theoremsData.map((theorem) => {
                    return (
                      <TheoremsCard theorem={theorem} isAdmin={user.isAdmin} />
                    );
                  })}
                  <TheoremCardAdd type="theorem" />
                </div>
              </TabsContent>
              <TabsContent value="details">
                {<KPIsTheoremStatus />}
                <div className="bg-card p-5 rounded-lg pt-2! mt-3 mx-0!">
                  <DataTable
                    columns={theoremsColumns}
                    data={theoremsData}
                    filtersInput={[
                      { colName: "title", inputType: "normal" },
                      {
                        colName: "status",
                        inputType: "select",
                        selectValues: StatusTheorem,
                      },
                      {
                        colName: "category",
                        inputType: "select",
                        selectValues: categoryTheorem,
                      },
                    ]}
                  />
                </div>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="sm:mt-5 grid grid-cols-4 gap-5">
              {theoremsData.map((theorem) => {
                return (
                  <TheoremsCard theorem={theorem} isAdmin={user?.isAdmin} />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
