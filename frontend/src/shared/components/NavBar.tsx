import { Button } from "@/components/ui/button";
import { Languages } from "../constants";
import { Link } from "react-router-dom";
import {
  CreditCardIcon,
  LogOutIcon,
  Menu,
  SettingsIcon,
  UserIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { useUserContext } from "@/app/context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-regular-svg-icons";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { faLanguage } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import type { LanguageCodeType } from "../types";
import { navBarLinks_ar } from "@/locales/ar/app.constants";
import { navBarLinks_fr } from "@/locales/fr/app.constants";
import { navBarLinks_en } from "@/locales/en/app.constants";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function NavBar() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useThemeContext();

  const { user, SignOutSession } = useUserContext();

  function changeLanguage(lang: string) {
    i18n.changeLanguage(lang);
    document.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }

  const handleLogOutSession = () => {
    SignOutSession();
  };

  function getNavBarLinks() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return navBarLinks_ar;
      case "fr":
        return navBarLinks_fr;
      default:
        return navBarLinks_en;
    }
  }

  return (
    <nav
      className={`shadow-lg ${theme === "light" ? "shadow-gray-200" : "shadow-gray-900/70"}  z-10 sticky sm:px-7 px-2 w-full`}
    >
      <div className="px-2 flex-between items-center">
        <Link to="/">
          <img
            src="/public/assets/icons/logo-full.png"
            alt="logo"
            className="w-25"
          />
        </Link>

        {/* it appears in medium and big Screen */}
        <ul className="flex lg:gap-9 gap-3 duration-0 max-sm:hidden">
          {getNavBarLinks().map((link) => (
            <li className="cursor-pointer hover:text-primary-500 duration-0">
              <Link to={link.route}>{link.label}</Link>
            </li>
          ))}
        </ul>
        {!user && (
          <div className="flex-center gap-4 max-sm:hidden!">
            <Button className=" py-4 px-5 border-primary-600 hover:bg-primary-600 hover:text-white border-2 text-primary-600 bg-transparent transition-none duration-500">
              <Link to="/signIn">Sign In</Link>
            </Button>
            <Button className="py-4 px-5 bg-primary-600 border-2 border-primary-600 font-medium! hover:bg-transparent hover:text-primary-600 transition-none">
              <Link to="/signUp">Sign Up</Link>
            </Button>
          </div>
        )}

        <div className="flex gap-2">
          {/* it appears in Phone Screen */}
          <div className="sm:hidden duration-500 flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Menu />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="px-2  w-37.5">
                {getNavBarLinks().map((link) => (
                  <>
                    <DropdownMenuItem className="cursor-pointer hover:text-primary-500 duration-300 p-2">
                      <Link to={link.route}>{link.label}</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </>
                ))}
                {!user && (
                  <>
                    <DropdownMenuItem className="cursor-pointer hover:text-primary-500 duration-300 p-2 w-full">
                      <Button className="w-full border-primary-600 border-2 text-primary-600 bg-transparent">
                        <Link to="/signIn">Sign In</Link>
                      </Button>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer hover:text-primary-500 duration-300 p-2 w-full">
                      <Button className="w-full bg-primary-600">
                        <Link to="/signUp">Sign Up</Link>
                      </Button>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <button
            className="text-sm border border-gray-500/30 py-1 px-2 font-medium flex-nowrap! rounded-lg flex-center gap-1 cursor-pointer"
            dir="ltr"
            onClick={() => {
              setTheme(theme === "light" ? "dark" : "light");
            }}
          >
            <FontAwesomeIcon icon={faMoon} />
            <span className="text-nowrap">{t("darkMode")}</span>
          </button>
          <Select
            defaultValue="en"
            onValueChange={(value) => changeLanguage(value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectGroup>
                {Languages.map((el) => (
                  <SelectItem value={el.code} key={el.code}>
                    <FontAwesomeIcon icon={faLanguage} />
                    {el.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              {user && (
                <Button variant="ghost" className="cursor-pointer">
                  <Avatar className="w-7 h-7">
                    <AvatarImage
                      src={user.image}
                      alt="@shadcn"
                      className="rounded-full w-7 h-7"
                    />
                    <AvatarFallback>CN</AvatarFallback>
                    <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                  </Avatar>
                  <span className="max-sm:hidden">{user.fullName}</span>
                </Button>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-2 -translate-x-7">
              <Link to={`/${user?.isAdmin ? "admin" : "user"}/settings`}>
                <DropdownMenuItem className="p-2">
                  <UserIcon />
                  Profile
                </DropdownMenuItem>
              </Link>
              <Link to={`/${user?.isAdmin ? "admin" : "user"}/settings`}>
                <DropdownMenuItem className="p-2">
                  {" "}
                  <SettingsIcon />
                  Settings
                </DropdownMenuItem>
              </Link>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                className="p-2 cursor-pointer"
                onClick={handleLogOutSession}
              >
                <LogOutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
