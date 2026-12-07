import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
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
import useLogin from "@/hooks/api/useLogin";
import { loginSchema, type LoginSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

// Shift + Alt + O to remove unncessary import
// Shift + Alt + F to format code indentation

function Login() {
    const { mutate, isPending } = useLogin();

    const form = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const handleLogin = (values: LoginSchema) => {
        mutate(values);
    };

    return (
        <div className="mt-40 flex justify-center">
            <Card className="w-full sm:max-w-md">
                <CardHeader>
                    <CardTitle>Login Page</CardTitle>
                    <CardDescription>
                        Help us improve by reporting bugs you encounter.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        id="form-login"
                        onSubmit={form.handleSubmit(handleLogin)}
                    >
                        <FieldGroup>
                            <Controller
                                name="email"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-login-email">
                                            Email
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-login-email"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="email@mail.com"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="password"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="form-login-password">
                                            Password
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-login-password"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Your password"
                                            type="password"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />
                        </FieldGroup>
                    </form>
                </CardContent>
                <CardFooter>
                    <Field orientation="horizontal">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => form.reset()}
                        >
                            Reset
                        </Button>
                        <Button
                            type="submit"
                            form="form-login"
                            disabled={isPending}
                        >
                            {isPending ? "Loading" : "Submit"}
                        </Button>
                    </Field>
                </CardFooter>
            </Card>
        </div>
    );
}

export default Login;
