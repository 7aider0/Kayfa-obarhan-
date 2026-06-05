import type z from "zod";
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
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signInSchema } from "../lib/validation";
import { Link, useNavigate } from "react-router-dom";
import { SpinnerEmpty } from "../components/SpinnerEmpty";
import { useUserContext } from "@/app/context/AuthContext";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function SignIn() {
  const { theme } = useThemeContext();
  const { user, isLoading, checkIsAuthenticated, signInAccount } =
    useUserContext();
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: z.infer<typeof signInSchema>) {
    const account = await signInAccount(data.email, data.password);
    if (!account) {
      return;
    } else {
      if (user?.isAdmin) navigate("/admin");
      else navigate("/user");
    }
  }

  if (isLoading) return <SpinnerEmpty />;
  else
    return (
      <div
        className="h-[calc(100vh-76px)] flex-center w-full bg-cover bg-right "
        style={{
          backgroundImage:
            theme === "dark" || theme === "system"
              ? "url('/public/assets/imgs/backgroundMathDark.png')"
              : "url('/public/assets/imgs/backgroundMath.png')",
        }}
      >
        <div className="w-full sm:w-md">
          <Card className="w-full p-5">
            <CardHeader>
              <div className="w-full flex-center">
                <img
                  src="/public/assets/icons/logo-full.png"
                  alt="logo"
                  className="w-30"
                />
              </div>
              <CardTitle className="text-2xl font-bold text-center">
                Log in to your account
              </CardTitle>
              <CardDescription className="text-base text-center">
                Welcome back! Please enter your details.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4">
              <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                <FieldGroup>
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
                          autoComplete="on"
                          type="password"
                          className="h-10 placeholder:text-base"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>
                <label className="flex items-center mt-5 mb-3 gap-2">
                  <input type="checkbox" className="accent-cyan-600" />{" "}
                  <span>Keep me signed in</span>
                </label>
                <Field orientation="horizontal">
                  <Button
                    type="submit"
                    form="form-rhf-demo"
                    className="w-full h-10 text-base bg-cyan-600 hover:bg-cyan-600/70 cursor-pointer text-white"
                  >
                    {isLoading ? "Loading..." : "Submit"}
                  </Button>
                </Field>
                <p className="text-center mt-3 font-medium">
                  Don't have an account?{" "}
                  <Link to="/signUp" className="text-cyan-600 cursor-pointer ">
                    Sign up
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
}
