import { axiosInstance } from "@/lib/axios";
import type { RegisterSchema } from "@/schemas/auth";
import { useMutation } from "@tanstack/react-query";

function useRegister() {
    return useMutation({
        mutationFn: async (values: RegisterSchema) => {
            await axiosInstance.post("/users/register", {
                name: values.name,
                email: values.email,
                password: values.password,
            });
        },
        onSuccess: () => {
            alert("Register success!");
        },
        onError: () => {
            alert("Register failed!");
        },
    });
}

export default useRegister;
