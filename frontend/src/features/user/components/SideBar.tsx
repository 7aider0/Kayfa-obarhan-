import { useUserContext } from "@/app/context/AuthContext";
import {
  linksSideBarAdmin_ar,
  linksSideBarUser_ar,
} from "@/locales/ar/app.constants";
import {
  linksSideBarAdmin_en,
  linksSideBarUser_en,
} from "@/locales/en/app.constants";
import {
  linksSideBarAdmin_fr,
  linksSideBarUser_fr,
} from "@/locales/fr/app.constants";
import { avatar } from "@/shared/lib/appwrite/config";
import type { LanguageCodeType } from "@/shared/types";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function SideBar({ isSideBarOpen }: { isSideBarOpen: boolean }) {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState<boolean>(() => window.innerWidth > 670);
  const { user } = useUserContext();

  function getLinksSideBarAdmin() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return linksSideBarAdmin_ar;
      case "fr":
        return linksSideBarAdmin_fr;
      default:
        return linksSideBarAdmin_en;
    }
  }
  function getLinksSideBarUser() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return linksSideBarUser_ar;
      case "fr":
        return linksSideBarUser_fr;
      default:
        return linksSideBarUser_en;
    }
  }
  const [activeLink, setActiveLink] = useState(
    user?.isAdmin
      ? getLinksSideBarAdmin()[0].links[0].label
      : getLinksSideBarUser()[0].label,
  );

  return (
    isSideBarOpen && (
      <div
        className={`w-full ${isOpen ? "max-w-60" : "max-w-20 pt-18"} bg-card py-10 relative border-r`}
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center">
            <img
              src={user?.image || avatar.getInitials(user?.fullName)}
              alt="user-image"
              className={` rounded-full  ${isOpen ? "w-20 h-20" : "w-12 h-12"}`}
            />

            {user?.isAdmin ? (
              <>
                <p className="text-xl font-semibold mt-2">كيف أبرهن</p>
                <p className="text-base font-medium text-gray-600 ">
                  Admin workspace
                </p>
              </>
            ) : (
              <>
                <p
                  className={` ${!isOpen && "text-base!"} text-center! sm:text-xl font-semibold mt-2`}
                >
                  {isOpen
                    ? `Welcome, ${user?.fullName?.split(" ")[0]}`
                    : user?.fullName}
                </p>
                <p
                  className={`text-sm font-medium text-gray-600 text-center ${!isOpen && "text-[10px]!"}`}
                >
                  ({user?.class})
                </p>
                {isOpen && (
                  <p className="text-sm font-medium text-gray-500">
                    {user?.email}
                  </p>
                )}
              </>
            )}
          </div>
          <ul className={` flex flex-col ${isOpen ? "" : "gap-4"}pl-5`}>
            {user?.isAdmin
              ? getLinksSideBarAdmin().map((linkGroup) => {
                  return (
                    <li className="text-gray-500 text-sm mt-2">
                      <h3 className={`${!isOpen && "text-center"}`}>
                        {linkGroup.groupTitle}
                      </h3>
                      <ul>
                        {linkGroup.links.map((link) => {
                          return (
                            <li
                              key={link.id}
                              className={`px-4 ${activeLink == link.label && "border-l-5"} border-cyan-600 text-gray-500 my-1`}
                              onClick={() => setActiveLink(link.label)}
                            >
                              <Link
                                to={link.route}
                                className={`flex items-center gap-2 cursor-pointer text-sm font-medium hover:bg-cyan-600/10 hover:text-cyan-700 ${activeLink == link.label && "bg-cyan-600/10 text-cyan-700"} p-3 rounded-lg `}
                              >
                                <FontAwesomeIcon
                                  icon={link.icon}
                                  className="-translate-y-0.5 "
                                />
                                {isOpen && link.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                })
              : getLinksSideBarUser().map((link) => {
                  return (
                    <li
                      key={link.id}
                      className={`px-4 ${activeLink == link.label && "border-l-5"} border-cyan-600 text-gray-500 my-1`}
                      onClick={() => setActiveLink(link.label)}
                    >
                      <Link
                        to={link.route}
                        className={`flex items-center gap-2 cursor-pointer text-sm font-medium hover:bg-cyan-600/10 hover:text-cyan-700 ${activeLink == link.label && "bg-cyan-600/10 text-cyan-700"} p-3 rounded-lg `}
                      >
                        <FontAwesomeIcon
                          icon={link.icon}
                          className="text-lg -translate-y-0.5 "
                        />
                        {isOpen && link.label}
                      </Link>
                    </li>
                  );
                })}
          </ul>
        </div>
        <div
          className="w-full cursor-pointer"
          onClick={() => setIsOpen((old) => !old)}
        >
          {isOpen ? (
            <FontAwesomeIcon
              icon={faAngleLeft}
              className="absolute top-5 right-3 bg-muted text-gray-500 rounded-full p-1"
            />
          ) : (
            <FontAwesomeIcon
              icon={faAngleRight}
              className="absolute top-5 right-3 bg-muted text-gray-500 rounded-full p-1"
            />
          )}
        </div>
      </div>
    )
  );
}
