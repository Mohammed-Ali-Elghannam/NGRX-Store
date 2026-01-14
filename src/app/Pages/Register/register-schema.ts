import { email, minLength, required, schema, validate } from "@angular/forms/signals";

export type RegisterModel = {
        username: string;
        email: string;
        password: string;
        rePassword: string
}

export const registerSchema = schema<RegisterModel>((rootPath) => {
        required(rootPath.username, { message: "UserName Is Required" });
        minLength(rootPath.username, 10, { message: "UserName must be 10 characters at least" });

        required(rootPath.email, { message: "Email Is Required" });
        email(rootPath.email, { message: 'Enter a valid email address' });
        minLength(rootPath.email, 10, { message: "Email must be 10 characters at least" });

        required(rootPath.password, { message: "Password Is Required" });
        minLength(rootPath.password, 6, { message: "Password must be 6 characters at least" });

        //required(rootPath.rePassword,{message:"Pleaswe , re-enter your password"});
        //minLength(rootPath.rePassword,6 ,{message:"Password must be 6 characters at least"});
        validate(rootPath.rePassword, ({ value, valueOf }) => {
                const rePassword = value();
                const password = valueOf(rootPath.password);

                if (!password) {
                        return null
                }

                if (password !== rePassword) {
                        return {
                                kind: 'passwordMissmatch',
                                message: "Passwords don't match"
                        }
                }

                return null
        })
})