import { Button } from "@/components/ui/button";
import { useAuth } from "@/stores/useAuth";
import { Link } from "react-router";

function Navbar() {
    const { user, logout } = useAuth();

    return (
        <div className="container mx-auto mt-4 flex items-center justify-between rounded-xl border border-black p-4">
            <Link to="/">
                <p className="text-2xl font-bold">BlogHub</p>
            </Link>

            {user ? (
                <div className="flex items-center gap-4">
                    <p>{user?.name}</p>
                    <Button variant="destructive" onClick={logout}>
                        Logout
                    </Button>
                </div>
            ) : (
                <Link to="/login">
                    <Button variant="outline">Login</Button>
                </Link>
            )}
        </div>
    );
}

export default Navbar;
