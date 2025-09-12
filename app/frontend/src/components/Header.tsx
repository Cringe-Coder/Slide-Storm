import { useNavigate } from "react-router";
import Button from "./Button";

export default function Header() {
    const navigate = useNavigate();

    return <div className="header">
        <div className="float-left">
            <Button text="Beitreten" onClick={() => { navigate("/") }} />
            <Button text="Erstellen" onClick={() => { navigate("/create") }} />
            <Button text="Bibliothek" onClick={() => { navigate("/library") }} />
        </div>
    </div>
}