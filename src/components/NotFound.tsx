import { Button } from "@/components/ui/button";
import { Link } from "react-router";

interface NotFoundProps {
    message?: string;
    showBtnHome?: boolean;
}

function NotFound(props: NotFoundProps) {
    return (
        <div className="flex h-40 flex-col items-center justify-center">
            <p>{props.message ? props.message : "Not Found"}</p>

            {props.showBtnHome && (
                <Link to="/">
                    <Button>Home</Button>
                </Link>
            )}
        </div>
    );
}

export default NotFound;
