import { useEffect, useState } from 'react'
import '../App.css'
import Button from '../components/Button'
import Input from '../components/Input'
import Logo from '../components/Logo'
import { useLocation, useNavigate } from 'react-router'

export default function EnterNicknamePage() {
    const [nameInput, setNameInput] = useState('');

    const navigate = useNavigate();
    const { state } = useLocation();

    useEffect(() => {
        if (!state) {
            navigate("/");
        }
    }, [])

    return <>
        <p>
            <Logo />
        </p>
        <p>
            <Input
                type="text"
                placeholder="Name"
                onChange={(e) => {
                    setNameInput(e.target.value);
                }}
            />
        </p>
        <p>
            <Button
                text={"Beitreten"}
                onClick={() => {
                    if (nameInput.length > 1) {
                        navigate("/lobby", {state: {...state, username: nameInput}})
                    } else {
                        console.error("Name has to be atleast 1 character long.")
                    }
                }}
            />
        </p>
    </>
}
