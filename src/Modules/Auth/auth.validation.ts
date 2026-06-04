import * as z from "zod";
import { generalFields } from "../../Middlewares/validation.middleware";


const appRoleField = z.enum(["PATIENT", "DOCTOR", "HOSPITAL"]);

export const loginSchema = {
  body: z.strictObject({
    email: generalFields.email,
    password: generalFields.password,
    role: appRoleField,
  }),
};

export const confirmEmailSchema = {
  body: z.strictObject({
    email: generalFields.email,
    otp: generalFields.otp,

  }),
};

export const signUpSchema = {
  body: loginSchema.body.extend({
    username: generalFields.username,
    confirmPassword: generalFields.confirmPassword,
  })
  .superRefine((data, ctx) =>{
    if (data.password !== data.confirmPassword) {
        ctx.addIssue({
            code: "custom",
            path: ["confirmPassword"],
            message: "Password Missmatch",
        });

        if (data.username?.split(" ").length != 2) {
            ctx.addIssue({
                code: "custom",
                path: ["username"],
                message: "Username must be 2 words",
            });
        }
    }
  }),  
  
};

