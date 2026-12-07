import useRegister from "@/hooks/api/useRegister";
import { registerSchema, type RegisterSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

// Shift + Alt + O to remove unnecessary import
// Shift + Alt + F to format code indentation

function Register2() {
    const { mutate, isPending } = useRegister();

    const { register, handleSubmit, formState } = useForm<RegisterSchema>({
        resolver: zodResolver(registerSchema),
    });

    const handleRegister = (value: RegisterSchema) => {
        mutate(value);
    };

    return (
        <div>
            <div className="flex h-screen items-center justify-center">
                <form
                    onSubmit={handleSubmit(handleRegister)}
                    className="min-w-xl space-y-4 border border-black p-8"
                >
                    <h1 className="text-center text-2xl font-bold">
                        Register Page
                    </h1>

                    <div>
                        <label>Name</label>
                        <input
                            type="text"
                            className="w-full border border-black p-2"
                            placeholder="John Doe"
                            {...register("name")}
                        />
                        {formState.errors.name ? (
                            <p className="text-red-500">
                                {formState.errors.name.message}
                            </p>
                        ) : null}
                    </div>
                    <div>
                        <label>Email</label>
                        <input
                            type="email"
                            className="w-full border border-black p-2"
                            placeholder="john@mail.com"
                            {...register("email")}
                        />
                        {formState.errors.email ? (
                            <p className="text-red-500">
                                {formState.errors.email.message}
                            </p>
                        ) : null}
                    </div>
                    <div>
                        <label>Password</label>
                        <input
                            type="password"
                            className="w-full border border-black p-2"
                            placeholder="Your password"
                            {...register("password")}
                        />
                        {formState.errors.password ? (
                            <p className="text-red-500">
                                {formState.errors.password.message}
                            </p>
                        ) : null}
                    </div>

                    <button
                        type="submit"
                        className="w-full border border-black py-4 hover:cursor-pointer"
                        disabled={isPending}
                    >
                        {isPending ? "Loading" : "Register"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Register2;
