import { useState } from "react";
import { axiosInstance } from "../lib/axios";

function Register() {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleRegister = async () => {
        try {
            setIsLoading(true);
            await axiosInstance.post("/users/register", {
                name,
                email,
                password,
            });

            alert("Register success!");
        } catch (error) {
            alert("Register failed!");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen items-center justify-center">
            <div className="min-w-xl space-y-4 border border-black p-8">
                <h1 className="text-center text-2xl font-bold">
                    Register Page
                </h1>

                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        className="w-full border border-black p-2"
                        placeholder="John Doe"
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        className="w-full border border-black p-2"
                        placeholder="john@mail.com"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        className="w-full border border-black p-2"
                        placeholder="Your password"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    className="w-full border border-black py-4 hover:cursor-pointer"
                    onClick={handleRegister}
                    disabled={isLoading}
                >
                    {isLoading ? "Loading" : "Register"}
                </button>
            </div>
        </div>
    );
}

export default Register;
