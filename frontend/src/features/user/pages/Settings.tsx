import { useUserContext } from "@/app/context/AuthContext";
import { useThemeContext } from "@/app/context/ThemeContext";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import ThemeSelector from "@/shared/components/ThemeSelector";
import {
  classes,
  DifficultyAssignmen,
  getCardBackground,
  getDifficultyColors,
  Languages,
  PracticeModes,
} from "@/shared/constants";
import { avatar } from "@/shared/lib/appwrite/config";
import {
  contactInformationSchema,
  profileInformationSchema,
} from "@/shared/lib/validation";
import {
  faBell,
  faFloppyDisk,
  faTrashCan,
  faUser,
} from "@fortawesome/free-regular-svg-icons";
import {
  faArrowsRotate,
  faCircle,
  faLanguage,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import type z from "zod";

/**
 * Safely parse a birthday string from the DB into a Date object.
 * Supports ISO format (YYYY-MM-DD) and legacy fr-FR format (DD/MM/YYYY).
 * Falls back to today if the string is missing or unparseable.
 */
function parseBirthday(value: string | undefined | null): Date {
  if (!value) return new Date();

  // ISO format: YYYY-MM-DD — always safe for new Date()
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const d = new Date(value);
    return isNaN(d.getTime()) ? new Date() : d;
  }

  // Legacy fr-FR format: DD/MM/YYYY
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
    const [day, month, year] = value.split("/");
    const d = new Date(`${year}-${month}-${day}`);
    return isNaN(d.getTime()) ? new Date() : d;
  }

  // Last resort
  const d = new Date(value);
  return isNaN(d.getTime()) ? new Date() : d;
}

export default function Settings() {
  const { user, updateUser, token, isLoading } = useUserContext();
  const [open, setOpen] = useState(false);

  const [openAlertProfileConfirmation, setOpenAlertProfileConfirmation] =
    useState(false);
  const [openAlertContactConfirmation, setOpenAlertContactConfirmation] =
    useState(false);
  const [currentTabs, setCurrentTabs] = useState<
    "updateProfile" | "preference" | "notification"
  >("updateProfile");

  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>(
    user?.image || "",
  );
  const [imageFile, setImageFile] = useState<File | null>(null);

  {
    /* Preference */
  }
  const { theme, setTheme } = useThemeContext();
  const cardColorsLight = getCardBackground("light");
  const cardColors = getCardBackground(theme);
  const [cardColor, setCardColor] = useState(cardColorsLight[0]);

  const { t, i18n } = useTranslation();
  function changeLanguage(lang: string) {
    i18n.changeLanguage(lang);
    document.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }
  const profileInformationForm = useForm<
    z.infer<typeof profileInformationSchema>
  >({
    resolver: zodResolver(profileInformationSchema),
    defaultValues: {
      email: user?.email,
      class: user?.class,
      firstName: user?.fullName.split(" ")[0],
      lastName: user?.fullName.split(" ").slice(1).join(" "),
      role: user?.isAdmin ? "Administrator" : "Student",
    },
  });

  const ContactInformationForm = useForm<
    z.infer<typeof contactInformationSchema>
  >({
    resolver: zodResolver(contactInformationSchema),
    defaultValues: {
      phone: user?.phone,
      // FIX: use parseBirthday so both ISO and legacy fr-FR strings are handled
      birthday: parseBirthday(user?.birthday),
      address: user?.address ?? "",
    },
  });

  // Sync profile form + image whenever the user object updates in context
  useEffect(() => {
    profileInformationForm.reset({
      email: user?.email,
      class: user?.class,
      firstName: user?.fullName.split(" ")[0],
      lastName: user?.fullName.split(" ").slice(1).join(" "),
      role: user?.isAdmin ? "Administrator" : "Student",
    });
    setImagePreviewUrl(user?.image || "");
    setImageFile(null);
  }, [user, profileInformationForm]);

  // Sync contact form whenever the user object updates in context
  useEffect(() => {
    ContactInformationForm.reset({
      phone: user?.phone,
      // FIX: use parseBirthday — never produces Invalid Date
      birthday: parseBirthday(user?.birthday),
      address: user?.address ?? "",
    });
  }, [user, ContactInformationForm]);

  function readFileAsBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsDataURL(file);
    });
  }

  async function onSubmitProfileForm(
    data: z.infer<typeof profileInformationSchema>,
  ) {
    if (user) {
      let imageBase64: string | null = null;
      if (imageFile) {
        imageBase64 = await readFileAsBase64(imageFile);
      }

      const res = await updateUser(
        {
          ...user,
          fullName: data.firstName + " " + data.lastName,
          class: data.class,
          image: imageBase64 ?? imagePreviewUrl ?? user.image,
        },
        token || "",
      );
      if (res) toast.success("Update successful");
      profileInformationForm.reset({
        email: data.email,
        class: data.class,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
      });
      setImageFile(null);
    }
  }

  async function onSubmitContactForm(
    data: z.infer<typeof contactInformationSchema>,
  ) {
    if (user) {
      // FIX: store as ISO string (YYYY-MM-DD) so it round-trips safely via new Date()
      const birthdayISO =
        data.birthday instanceof Date
          ? [
              data.birthday.getFullYear(),
              String(data.birthday.getMonth() + 1).padStart(2, "0"),
              String(data.birthday.getDate()).padStart(2, "0"),
            ].join("-")
          : data.birthday;

      const res = await updateUser(
        {
          ...user,
          phone: data.phone,
          birthday: birthdayISO, // e.g. "2001-04-25" — always parseable
          address: data.address ?? "",
        },
        token || "",
      );

      if (res) toast.success("Update successful");
      // Reset the form with the Date object (not the string) so RHF stays in sync
      ContactInformationForm.reset({
        phone: data.phone,
        birthday:
          data.birthday instanceof Date
            ? data.birthday
            : parseBirthday(data.birthday),
        address: data.address ?? "",
      });
    }
  }

  function handleDeletePhoto() {
    setImagePreviewUrl(avatar.getInitials(user?.fullName));
    setImageFile(null);
  }

  return (
    <>
      <div className="flex-1 max-sm:p-2 pr-0">
        {/* Header */}
        <div className="px-5 py-3 bg-card m-2">
          <h1 className="sm:text-2xl max-sm:text-xl font-medium">
            {t("settings")}
          </h1>
          <div className="flex justify-between">
            <p className="sm:text-sm max-sm:text-base text-gray-500/80 font-medium max-sm:mb-3">
              {t("manageAccount")}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="my-4 mx-5 text-gray-500/80 rounded-t-lg">
          <div className="flex gap-5 text-sm bg-card rounded-t-lg">
            <div
              className={`px-8 py-3 border-b-2 text-gray-500/80 font-medium border-transparent ${
                currentTabs === "updateProfile" &&
                "text-[#4076e8]! border-[#2966d6]!"
              } cursor-pointer`}
              onClick={() => setCurrentTabs("updateProfile")}
            >
              <FontAwesomeIcon icon={faUser} className="mr-2" />
              {t("updateProfile")}
            </div>
            <div
              className={`px-8 py-3 border-b-2 text-gray-500/80 font-medium border-transparent ${
                currentTabs === "preference" &&
                "text-[#4076e8]! border-[#2966d6]!"
              } cursor-pointer`}
              onClick={() => setCurrentTabs("preference")}
            >
              <FontAwesomeIcon icon={faSliders} className="mr-2" />
              {t("preference")}
            </div>
            <div
              className={`px-8 py-3 border-b-2 text-gray-500/80 font-medium border-transparent ${
                currentTabs === "notification" &&
                "text-[#4076e8]! border-[#2966d6]!"
              } cursor-pointer`}
              onClick={() => setCurrentTabs("notification")}
            >
              <FontAwesomeIcon icon={faBell} className="mr-2" />
              {t("notification")}
            </div>
          </div>
        </div>
        {/* Update Profile */}
        {currentTabs === "updateProfile" && (
          <>
            {/* Profile Information */}
            <div className="mx-5 bg-card px-6 py-4 pb-4 flex border border-gray-500/25 rounded-lg">
              <div className="flex-1">
                <h1 className="text-lg font-medium">{t("profileInfo")}</h1>
                <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-5">
                  {t("updateProfileInfo")}
                </p>

                <div>
                  <p className="text-sm font-medium">{t("profilePicture")}</p>
                  <div className="flex gap-5 items-center">
                    <span className="relative">
                      <img
                        src={imagePreviewUrl}
                        alt="user-image"
                        className="rounded-full w-25 h-25 mt-2 object-cover"
                      />
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <span
                            className={`${avatar.getInitials(user?.fullName) === imagePreviewUrl && "hidden"} absolute w-7 h-7 flex items-center justify-center bg-card rounded-full right-0 bottom-2 shadow-md ${theme === "light" ? "shadow-gray-500/30" : "shadow-black/50"} cursor-pointer hover:bg-gray-200 hover:border-red-500 border`}
                          >
                            <FontAwesomeIcon
                              icon={faTrashCan}
                              className="text-[12px] text-red-500"
                            />
                          </span>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Remove profile photo?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              This will remove your current profile picture. You
                              can upload a new one at any time.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleDeletePhoto}>
                              Remove
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </span>

                    <div>
                      <div className="font-medium text-gray-500/80 text-sm mb-2.5">
                        {t("imageFormat")}
                      </div>
                      <div className="relative flex items-center justify-center gap-2 cursor-pointer border-gray-500/25 font-medium border rounded-md px-2 py-1 text-sm max-w-38">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 3v12" />
                          <path d="m17 8-5-5-5 5" />
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        </svg>
                        <span>{t("changePhoto")}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setImageFile(file);
                              setImagePreviewUrl(URL.createObjectURL(file));
                            }
                          }}
                          className="absolute left-0 top-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-2 px-5">
                <form id="form-profile">
                  <FieldGroup>
                    <div className="flex items-center gap-5">
                      <Controller
                        name="firstName"
                        control={profileInformationForm.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              htmlFor="form-firstName"
                              className="font-medium text-gray-500"
                            >
                              {t("firstName")}
                            </FieldLabel>
                            <Input
                              {...field}
                              id="form-firstName"
                              aria-invalid={fieldState.invalid}
                              placeholder="John"
                              autoComplete="given-name"
                              className="h-10 placeholder:text-base"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                      <Controller
                        name="lastName"
                        control={profileInformationForm.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              htmlFor="form-lastName"
                              className="font-medium text-gray-500"
                            >
                              {t("lastName")}
                            </FieldLabel>
                            <Input
                              {...field}
                              id="form-lastName"
                              aria-invalid={fieldState.invalid}
                              placeholder="Doe"
                              autoComplete="family-name"
                              className="h-10 placeholder:text-base"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </div>

                    <Controller
                      name="email"
                      control={profileInformationForm.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel
                            htmlFor="form-email"
                            className="font-medium text-gray-500"
                          >
                            {t("email")}
                          </FieldLabel>
                          <Input
                            {...field}
                            disabled
                            id="form-email"
                            aria-invalid={fieldState.invalid}
                            placeholder="username@example.com"
                            autoComplete="email"
                            className="h-10 placeholder:text-base"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    <div className="flex gap-5">
                      <Controller
                        name="class"
                        control={profileInformationForm.control}
                        render={({ field, fieldState }) => (
                          <Field
                            data-invalid={fieldState.invalid}
                            className="flex-1"
                          >
                            <FieldLabel
                              htmlFor="form-class"
                              className="font-medium text-gray-500"
                            >
                              {t("class")}
                            </FieldLabel>
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select your class" />
                              </SelectTrigger>
                              <SelectContent>
                                {classes.map((el) => (
                                  <SelectGroup key={el.groupLabel}>
                                    <SelectLabel>{el.groupLabel}</SelectLabel>
                                    {el.items.map((item) => (
                                      <SelectItem
                                        key={item.value}
                                        value={item.label}
                                      >
                                        {item.label}
                                      </SelectItem>
                                    ))}
                                  </SelectGroup>
                                ))}
                              </SelectContent>
                            </Select>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      <Controller
                        name="role"
                        control={profileInformationForm.control}
                        render={({ field, fieldState }) => (
                          <Field
                            data-invalid={fieldState.invalid}
                            className="flex-1"
                          >
                            <FieldLabel
                              htmlFor="form-role"
                              className="font-medium text-gray-500"
                            >
                              {t("role")}
                            </FieldLabel>
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                              disabled
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select role" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Administrator">
                                  Administrator
                                </SelectItem>
                                <SelectItem value="Student">Student</SelectItem>
                              </SelectContent>
                            </Select>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </div>
                  </FieldGroup>

                  <div className="flex items-center justify-end gap-5">
                    <button
                      type="button"
                      onClick={() => profileInformationForm.reset()}
                      className="font-medium px-6 cursor-pointer mt-5 py-2 rounded-md border border-gray-500/30 text-sm"
                    >
                      {t("cancel")}
                    </button>

                    <AlertDialog
                      open={openAlertProfileConfirmation}
                      onOpenChange={setOpenAlertProfileConfirmation}
                    >
                      <AlertDialogTrigger asChild>
                        <button
                          type="button"
                          className="font-medium px-6 cursor-pointer mt-5 py-2 rounded-md text-white bg-[#2663da] text-sm"
                        >
                          {isLoading ? (
                            <>
                              <Spinner /> Saving...
                            </>
                          ) : (
                            t("saveChanges")
                          )}
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Save profile changes?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Your profile information will be updated. This
                            cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={profileInformationForm.handleSubmit(
                              (data) => {
                                onSubmitProfileForm(data);
                                setOpenAlertProfileConfirmation(false);
                              },
                            )}
                          >
                            Continue
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mx-5 bg-card px-6 py-4 pb-4 flex border border-gray-500/25 rounded-lg mt-5">
              <div className="flex-1">
                <h1 className="text-lg font-medium">{t("contactInfo")}</h1>
                <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-5">
                  {t("contactHint")}
                </p>
              </div>

              <div className="flex-2 px-5">
                <form id="form-contact">
                  <FieldGroup>
                    <div className="flex items-center gap-5">
                      <Controller
                        name="phone"
                        control={ContactInformationForm.control}
                        render={({ field, fieldState }) => (
                          <Field
                            data-invalid={fieldState.invalid}
                            className="flex-1"
                          >
                            <FieldLabel
                              htmlFor="form-phone"
                              className="font-medium text-gray-500"
                            >
                              {t("phone")}
                            </FieldLabel>
                            <Input
                              {...field}
                              type="tel"
                              id="form-phone"
                              aria-invalid={fieldState.invalid}
                              placeholder="22 345 678"
                              autoComplete="tel"
                              className="h-10 placeholder:text-base"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      <Controller
                        name="birthday"
                        control={ContactInformationForm.control}
                        render={({ field, fieldState }) => (
                          <Field
                            data-invalid={fieldState.invalid}
                            className="flex-1 translate-y-1"
                          >
                            <FieldLabel
                              htmlFor="date"
                              className="font-medium text-gray-500"
                            >
                              {t("birthDate")}
                            </FieldLabel>
                            <Popover open={open} onOpenChange={setOpen}>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  id="date"
                                  type="button"
                                  className="justify-start font-normal w-full"
                                >
                                  {field.value instanceof Date &&
                                  !isNaN(field.value.getTime())
                                    ? field.value.toLocaleDateString()
                                    : "Select date"}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent
                                className="w-auto overflow-hidden p-0"
                                align="start"
                              >
                                <Calendar
                                  mode="single"
                                  selected={
                                    field.value instanceof Date &&
                                    !isNaN(field.value.getTime())
                                      ? field.value
                                      : undefined
                                  }
                                  defaultMonth={
                                    field.value instanceof Date &&
                                    !isNaN(field.value.getTime())
                                      ? field.value
                                      : undefined
                                  }
                                  captionLayout="dropdown"
                                  onSelect={(date) => {
                                    field.onChange(date);
                                    setOpen(false);
                                  }}
                                />
                              </PopoverContent>
                            </Popover>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </div>

                    <Controller
                      name="address"
                      control={ContactInformationForm.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel
                            htmlFor="form-address"
                            className="font-medium text-gray-500"
                          >
                            {t("address")}
                          </FieldLabel>
                          <Input
                            {...field}
                            id="form-address"
                            aria-invalid={fieldState.invalid}
                            placeholder="Tunis"
                            autoComplete="street-address"
                            className="h-10 placeholder:text-base"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                  </FieldGroup>

                  <div className="flex items-center justify-end gap-5">
                    <button
                      type="button"
                      onClick={() => ContactInformationForm.reset()}
                      className="font-medium px-6 cursor-pointer mt-5 py-2 rounded-md border border-gray-500/30 text-sm"
                    >
                      {t("cancel")}
                    </button>

                    <AlertDialog
                      open={openAlertContactConfirmation}
                      onOpenChange={setOpenAlertContactConfirmation}
                    >
                      <AlertDialogTrigger asChild>
                        <button
                          type="button"
                          className="font-medium px-6 cursor-pointer mt-5 py-2 rounded-md text-white bg-[#2663da] text-sm"
                        >
                          {t("saveChanges")}
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Save contact changes?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Your contact information will be updated.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={ContactInformationForm.handleSubmit(
                              (data) => {
                                onSubmitContactForm(data);
                                setOpenAlertContactConfirmation(false);
                              },
                            )}
                          >
                            Continue
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}
        {/* Preference */}
        {currentTabs === "preference" && (
          <div>
            <div className="flex">
              <div className="flex-1 flex flex-col gap-5">
                <div className="border border-gray-500/25 bg-card  rounded-lg mx-5 px-4 py-4">
                  <div>
                    {" "}
                    <h1 className="text-xl font-medium">Preferences</h1>
                    <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-5">
                      Customize your experience and language, appearance, and
                      learning preferences
                    </p>
                  </div>
                  <div className="ml-5">
                    <h2 className="text-base font-medium">Appearance</h2>
                    <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-5">
                      {" "}
                      Choose how the application looks for you
                    </p>
                    <div>
                      <ThemeSelector
                        value="light"
                        onChange={(theme: string) =>
                          setTheme(theme === "dark" ? "dark" : "light")
                        }
                      />
                    </div>
                  </div>
                  <div className="ml-5 ">
                    <h2 className="text-lg font-medium">Accent Color</h2>
                    <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                      {" "}
                      Choose your favorite accent color
                    </p>
                    <div>
                      <div className="tf-color-row">
                        {cardColorsLight.map((color, i) => {
                          console.log(color);
                          return (
                            <button
                              key={color}
                              className={`tf-color-swatch${cardColor === color ? " selected" : ""}`}
                              style={{ background: cardColors[i] }}
                              onClick={() => setCardColor(color)}
                              title={color}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border border-gray-500/25 bg-card  rounded-lg mx-5 px-4 py-4">
                  <div className="ml-5">
                    <h2 className="text-base font-medium">
                      Learning Preferences
                    </h2>
                    <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                      {" "}
                      Customize how content and practice are presented to you
                    </p>
                  </div>
                  {user?.isAdmin && (
                    <div className="ml-5">
                      <h2 className="text-base font-medium">
                        Default Difficulty level
                      </h2>
                      <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                        {" "}
                        Set the default difficulty level for new Assignment
                      </p>
                      <div>
                        <Select defaultValue={DifficultyAssignmen[1]}>
                          <SelectTrigger className="w-full max-w-48">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {DifficultyAssignmen.map((el) => (
                                <SelectItem value={el}>
                                  <FontAwesomeIcon
                                    icon={faCircle}
                                    className="text-xs"
                                    style={{
                                      color: getDifficultyColors(theme)[el].bg,
                                    }}
                                  />
                                  {el}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}
                  <div className="ml-5 mt-5">
                    <h2 className="text-base font-medium">Practice Mode</h2>
                    <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                      {" "}
                      Choose how you want to practice problems
                    </p>
                    <div>
                      <Select defaultValue={PracticeModes[0].value}>
                        <SelectTrigger className="w-full max-w-70 h-full min-h-13 text-start">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="">
                          <SelectGroup>
                            {PracticeModes.map((el) => (
                              <SelectItem value={el.value}>
                                <div>
                                  <h3 className="font-medium">{el.title}</h3>
                                  <p className="text-gray-500/80">
                                    {el.description}
                                  </p>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="border border-gray-500/25 bg-card  rounded-lg mx-5 px-4 py-4">
                  <div className="">
                    {" "}
                    <h1 className="text-xl font-medium">Content Display</h1>
                    <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-5">
                      Control how content is displayed across the platform.
                    </p>
                  </div>
                  <div className="ml-5 mt-5 flex items-center gap-5">
                    <div>
                      <h2 className="text-base font-medium">Items Per Page</h2>
                      <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                        {" "}
                        Set how many items to display in lists.
                      </p>
                    </div>
                    <input
                      type="number"
                      value={10}
                      className="border-border bg-input px-3 py-2 rounded-md"
                    />
                  </div>
                </div>
              </div>
              <div className="border-border! border bg-card flex-1 mr-5 pr-8 pl-3 rounded-md flex flex-col justify-between pb-5">
                <div>
                  <div className="ml-5 mt-5">
                    <h2 className="text-base font-medium">Language</h2>
                    <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                      {" "}
                      Select the language you prefer to use
                    </p>
                    <div>
                      <Select
                        defaultValue="en"
                        onValueChange={(value) => changeLanguage(value)}
                      >
                        <SelectTrigger className="w-full h-10!">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent position="popper">
                          <SelectGroup>
                            {Languages.map((el) => (
                              <SelectItem
                                value={el.code}
                                key={el.code}
                                className="gap-2"
                              >
                                <FontAwesomeIcon icon={faLanguage} />
                                {el.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="ml-5 mt-10">
                    <Field
                      orientation="horizontal"
                      className="flex items-center justify-between w-full"
                    >
                      <FieldLabel
                        htmlFor="2fa"
                        className="flex flex-col items-start"
                      >
                        <h2 className="text-base font-medium">
                          Show Hints by Default
                        </h2>
                        <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                          {" "}
                          Hints will be visible when solving problemes
                        </p>
                      </FieldLabel>
                      <Switch id="2fa" />
                    </Field>
                    <Field
                      orientation="horizontal"
                      className="flex items-center justify-between w-full"
                    >
                      <FieldLabel
                        htmlFor="sub"
                        className="flex flex-col items-start"
                      >
                        <h2 className="text-base font-medium">
                          Confirm Before Submitting
                        </h2>
                        <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                          {" "}
                          Show a confirmation dialog before submitting answer
                        </p>
                      </FieldLabel>
                      <Switch id="sub" checked />
                    </Field>
                    <Field
                      orientation="horizontal"
                      className="flex items-center justify-between w-full"
                    >
                      <FieldLabel
                        htmlFor="rec"
                        className="flex flex-col items-start"
                      >
                        <h2 className="text-base font-medium">
                          Smart Recommendations
                        </h2>
                        <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                          {" "}
                          Get personalized content recommandations.
                        </p>
                      </FieldLabel>
                      <Switch id="rec" />
                    </Field>
                  </div>
                </div>
                <Field
                  orientation="horizontal"
                  className="flex items-center justify-between w-full mt-auto! px-5"
                >
                  <FieldLabel
                    htmlFor="view"
                    className="flex flex-col items-start"
                  >
                    <h2 className="text-base font-medium">Compact View</h2>
                    <p className="text-sm text-gray-500/80 font-medium -mt-1 mb-3">
                      {" "}
                      Show more content in less space
                    </p>
                  </FieldLabel>
                  <Switch id="view" />
                </Field>
              </div>
            </div>
            <div className="flex items-center justify-end gap-5 my-5 mx-5">
              <button
                type="button"
                onClick={() => ContactInformationForm.reset()}
                className="font-medium px-6 cursor-pointer py-2 rounded-md border border-gray-500/30 text-sm flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faArrowsRotate} />
                Reset to Defaults
              </button>

              <AlertDialog
                open={openAlertContactConfirmation}
                onOpenChange={setOpenAlertContactConfirmation}
              >
                <AlertDialogTrigger asChild>
                  <button
                    type="button"
                    className="font-medium px-6 cursor-pointer  py-2 rounded-md text-white bg-[#2663da] text-sm flex items-center gap-2"
                  >
                    <FontAwesomeIcon icon={faFloppyDisk} />
                    Save Preferences
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Save contact changes?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Your contact information will be updated.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        )}
      </div>
      <style>{`
              .tf-color-row { display: flex; flex-wrap: wrap; gap: 10px; }
              .tf-color-swatch { width: 32px; height: 32px; border-radius: 50%; border: 3px solid transparent; cursor: pointer; transition: all .15s; padding: 0; outline: none; }
              .tf-color-swatch:hover { transform: scale(1.15); }
              .tf-color-swatch.selected { border-color: #5b50f0; box-shadow: 0 0 0 2px #fff, 0 0 0 4px #5b50f0; }`}</style>
    </>
  );
}
