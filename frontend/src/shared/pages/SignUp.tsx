import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldError, FieldGroup } from "@/components/ui/field";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field";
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
import { Input } from "@/components/ui/input";
import { signUpSchema } from "../lib/validation";
import type z from "zod";
import { Link, useNavigate } from "react-router-dom";
import { useUserContext } from "@/app/context/AuthContext";
import { classes } from "../constants";
import { useThemeContext } from "@/app/context/ThemeContext";
import { avatar } from "../lib/appwrite/config";

export default function SignUp() {
  const { theme } = useThemeContext();
  const [open, setOpen] = React.useState(false);
  const {signUpAccount, isLoading } = useUserContext();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: z.infer<typeof signUpSchema>) {
    try {
      const userData = {
        id: null,
        isAdmin: false,
        fullName: data.firstName + " " + data.lastName,
        email: data.email,
        image: avatar.getInitials(data.firstName),
        birthday: data.birthday.toISOString().split("T")[0],
        class: data.class,
        phone: data.phone,
        password: data.password,
      };

      const newUser = await signUpAccount(userData);

      if (!newUser) {
        return;
      }

      if (newUser.isAdmin) navigate("/admin");
      else navigate("/user");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <div
      className="sm:p-5 flex-center w-full bg-cover bg-center"
      style={{
        backgroundImage:
          theme === "dark" || theme === "system"
            ? "url('/public/assets/imgs/backgroundMathDark.png')"
            : "url('/public/assets/imgs/backgroundMath.png')",
      }}
    >
      <div className="w-full sm:w-md">
        <Card className="w-full px-5">
          <CardHeader>
            <div className="w-full flex-center">
              <img
                src="/public/assets/icons/logo-full.png"
                alt="logo"
                className="w-30"
              />
            </div>
            <CardTitle className="text-2xl font-bold text-center">
              Create a new account
            </CardTitle>
            <CardDescription className="text-base text-center">
              To use kayfa obarhan, Please enter your details.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                <div className="flex items-center gap-5">
                  <Controller
                    name="firstName"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="form-firstName"
                          className="text-lg"
                        >
                          FirstName
                        </FieldLabel>
                        <Input
                          {...field}
                          id="form-firstName"
                          aria-invalid={fieldState.invalid}
                          placeholder="exemple"
                          autoComplete="on"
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
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-lastName" className="text-lg">
                          LastName
                        </FieldLabel>
                        <Input
                          {...field}
                          id="form-lastName"
                          aria-invalid={fieldState.invalid}
                          placeholder="exemple"
                          autoComplete="on"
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
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-email" className="text-lg">
                        Email
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-email"
                        aria-invalid={fieldState.invalid}
                        placeholder="username@exemple.com"
                        autoComplete="on"
                        className="h-10 placeholder:text-base"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <div className="flex items-center gap-5">
                  <Controller
                    name="phone"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-phone" className="text-lg">
                          Phone
                        </FieldLabel>
                        <Input
                          {...field}
                          type="number"
                          id="form-phone"
                          aria-invalid={fieldState.invalid}
                          placeholder="22 345 678"
                          autoComplete="on"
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
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field
                        data-invalid={fieldState.invalid}
                        className="w-60 translate-y-1"
                      >
                        <FieldLabel htmlFor="date" className="text-lg">
                          Date of birth
                        </FieldLabel>
                        <Popover open={open} onOpenChange={setOpen}>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              id="date"
                              className="justify-start font-normal"
                            >
                              {field.value
                                ? field.value.toLocaleDateString()
                                : "Select date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            className="w-auto overflow-hidden p-0"
                            align="start"
                          >
                            <Calendar
                              aria-invalid={fieldState.invalid}
                              mode="single"
                              selected={field.value}
                              defaultMonth={field.value}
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
                  name="class"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                      <FieldLabel htmlFor="form-class" className="text-lg">
                        Class
                      </FieldLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select your class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {classes.map((el) => {
                              return (
                                <SelectGroup>
                                  <SelectLabel>{el.groupLabel}</SelectLabel>
                                  {el.items.map((el) => (
                                    <SelectItem key={el.value} value={el.label}>
                                      {el.label}
                                    </SelectItem>
                                  ))}
                                </SelectGroup>
                              );
                            })}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <div className="flex items-center gap-5">
                  <Controller
                    name="password"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-password" className="text-lg">
                          Password
                        </FieldLabel>
                        <Input
                          {...field}
                          id="form-password"
                          aria-invalid={fieldState.invalid}
                          placeholder="*******"
                          autoComplete="off"
                          type="password"
                          className="h-10 placeholder:text-base"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                  <Controller
                    name="confirmPassword"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          htmlFor="form-confirmPassword"
                          className="text-lg"
                        >
                          Confirm Password
                        </FieldLabel>
                        <Input
                          {...field}
                          id="form-confirmPassword"
                          aria-invalid={fieldState.invalid}
                          placeholder="*******"
                          autoComplete="off"
                          type="password"
                          className="h-10 placeholder:text-base"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>
              </FieldGroup>
              <label className="flex items-center mt-5 mb-3 gap-2">
                <input type="checkbox" className="accent-cyan-600" />{" "}
                <span>Keep me signed in</span>
              </label>
              <Field orientation="horizontal">
                <Button
                  type="submit"
                  form="form-rhf-demo"
                  className="w-full h-10 text-base bg-cyan-600 hover:bg-cyan-600/70 cursor-pointer"
                >
                  {isLoading ? "Loading..." : "Submit"}
                </Button>
              </Field>
              <p className="text-center mt-3 font-medium">
                Already have an account ?{" "}
                <Link to="/signIn" className="text-cyan-600 cursor-pointer ">
                  Log in
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
