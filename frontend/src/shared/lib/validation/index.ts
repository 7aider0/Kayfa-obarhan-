import z from "zod";

export const signInSchema = z.object({
  email: z.email("wrong email"),
  password: z
    .string()
    .min(5, "Password must be at least 5 characters.")
    .max(20, "Password must be at most 20 characters."),
});

export const signUpSchema = z
  .object({
    firstName: z
      .string("First name is required")
      .min(3, "First name must be at least 3 characters.")
      .max(32, "First name must be at most 32 characters."),

    lastName: z
      .string("Last name is required")
      .min(3, "Last name must be at least 3 characters.")
      .max(32, "Last name must be at most 32 characters."),

    email: z.string("Email is required").email("Email is invalid"),

    phone: z.coerce.number("Phone number is required"),

    birthday: z.date("Birthday must be a valid date"),
    password: z
      .string("Password is required")
      .min(8, "Password must be at least 8 characters.")
      .max(20, "Password must be at most 20 characters."),

    confirmPassword: z.string("Password confirmation is required"),

    class: z.string("Class is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const profileInformationSchema = z.object({
  firstName: z
    .string("First name is required")
    .min(3, "First name must be at least 3 characters.")
    .max(32, "First name must be at most 32 characters."),

  lastName: z
    .string("Last name is required")
    .min(3, "Last name must be at least 3 characters.")
    .max(32, "Last name must be at most 32 characters."),

  email: z.string("Email is required").email("Email is invalid"),
  role: z.string("Role is required"),

  class: z.string("Class is required"),
});

export const contactInformationSchema = z.object({
  phone: z.coerce.number("Phone number is required"),
  birthday: z.date("Birthday must be a valid date"),
  address: z.string().min(0),
});
