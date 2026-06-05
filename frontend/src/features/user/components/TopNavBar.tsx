import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useUserContext } from "@/app/context/AuthContext";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Languages } from "@/shared/constants";
import { faSistrix } from "@fortawesome/free-brands-svg-icons";
import { faBell, faMoon } from "@fortawesome/free-regular-svg-icons";
import { faBarsStaggered, faLanguage, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  LogOutIcon,
  SettingsIcon,
  Sun,
  UserIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useThemeContext } from "@/app/context/ThemeContext";

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  unread: boolean;
};

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    title: "مرحباً بك في كيف أبرهن! 👋",
    message: "يسعدنا انضمامك. ابدأ باستكشاف جميع الميزات التي يوفرها التطبيق.",
    time: "الآن",
    unread: true,
  },
];

type PropsType = {
  setIsSideBarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function TopNavBar({ setIsSideBarOpen }: PropsType) {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useThemeContext();
  const { user, SignOutSession, isLoading } = useUserContext();

  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(
    INITIAL_NOTIFICATIONS,
  );
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBellClick = () => {
    setNotifOpen((prev) => !prev);
    // mark all as read when opening
    if (!notifOpen) {
      setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    }
  };

  function changeLanguage(lang: string) {
    i18n.changeLanguage(lang);
    document.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }

  const handleLogOutSession = async () => {
    await SignOutSession();
    toast.success("You've been logged out successfully.");
  };

  return (
    <div className="p-2 md:px-10 px-4 sticky shadow-sm z-10 bg-card border-b-1">
      <div className="flex justify-between items-center">
        <Link to="/" className="flex items-center md:gap-3 max-md:flex-col">
          <img
            src="/public/assets/icons/logo-mark.png"
            alt="logo"
            className="sm:w-12 w-10"
          />
          <span className="font-semibold text-cyan-600/80 max-sm:text-xs">
            كيف أبرهن
          </span>
        </Link>

        <div className="flex items-center md:gap-5 gap-3">
          <Field
            orientation="horizontal"
            className="bg-gray-200/60 px-2 py-1 rounded-lg bg-input"
          >
            <FontAwesomeIcon
              icon={faSistrix}
              className="text-gray-500/70 sm:text-base"
            />
            <input
              type="search"
              placeholder={t("searchPlaceHolder")}
              className="sm:placeholder:text-base outline-0 min-h-7 focus:w-80 max-md:focus:w-30 md:w-50 w-20"
            />
          </Field>

          {/* ── Notification Bell ── */}
          <div ref={notifRef} className="relative">
            <div className="relative cursor-pointer" onClick={handleBellClick}>
              <FontAwesomeIcon
                icon={faBell}
                className="sm:text-lg text-base text-gray-500"
              />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-0.5 flex items-center justify-center bg-red-500 text-white text-[10px] font-medium rounded-full border-2 border-white dark:border-gray-900">
                  {unreadCount}
                </span>
              )}
            </div>

            {notifOpen && (
              <div className="absolute right-0 mt-3 w-80 bg-card border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                    {t("notifications") ?? "الإشعارات"}
                  </span>
                  <button
                    onClick={() => setNotifOpen(false)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                  >
                    <FontAwesomeIcon icon={faXmark} className="text-sm" />
                  </button>
                </div>

                {/* Notification list */}
                {notifications.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-6">
                    {t("noNotifications") ?? "لا توجد إشعارات"}
                  </p>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="flex items-start gap-3 px-4 py-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-full bg-cyan-50 dark:bg-cyan-900/30 flex items-center justify-center flex-shrink-0">
                        <FontAwesomeIcon
                          icon={faBell}
                          className="text-cyan-600 text-sm"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                          {notif.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
                          {notif.message}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {notif.time}
                        </p>
                      </div>
                      {notif.unread && (
                        <span className="w-2 h-2 rounded-full bg-cyan-500 mt-1.5 flex-shrink-0" />
                      )}
                    </div>
                  ))
                )}

                {/* Footer */}
                <div className="px-4 py-2.5 text-center">
                  <button className="text-xs text-cyan-600 hover:underline">
                    {t("viewAllNotifications") ?? "عرض جميع الإشعارات"}
                  </button>
                </div>
              </div>
            )}
          </div>
          {/* ── End Notification Bell ── */}

          <button
            className="text-sm border border-gray-500/30 py-1 px-2 font-medium flex-nowrap! rounded-lg flex-center gap-1 cursor-pointer"
            dir="ltr"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? (
              <>
                <FontAwesomeIcon icon={faMoon} />
                <span className="text-nowrap">{t("darkMode")}</span>
              </>
            ) : (
              <>
                <Sun size={16} />
                <span className="text-nowrap">Light Mode</span>
              </>
            )}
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

          <Button
            className="bg-cyan-600 sm:p-5 hover:bg-cyan-400 cursor-pointer sm:text-lg sm:hidden"
            onClick={() => setIsSideBarOpen((old) => !old)}
          >
            <FontAwesomeIcon icon={faBarsStaggered} />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="cursor-pointer">
                <Avatar className="w-7 h-7">
                  <AvatarImage
                    src={user?.image}
                    alt="@shadcn"
                    className="rounded-full w-7 h-7"
                  />
                  <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                </Avatar>
                <span className="max-sm:hidden">{user?.fullName}</span>
              </Button>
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
                {isLoading ? (
                  <>
                    <Spinner /> Signing you out...
                  </>
                ) : (
                  "Logout"
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
