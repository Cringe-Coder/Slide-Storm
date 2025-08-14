import { useState } from 'react'
import '../App.css'
import Button from '../components/Button'
import Input from '../components/Input'
import Logo from '../components/Logo'
import { joinLobby } from '../services/joinService'
import { useNavigate } from 'react-router'

export default function JoinPage() {
    const [codeInput, setCodeInput] = useState('');
    const navigate = useNavigate();

    return <>
        <p>
            <Logo />
        </p>
        <p>
            <Input
                type="number"
                placeholder="123456"
                onChange={(e) => {
                    setCodeInput(e.target.value);
                }}
            />
        </p>
        <p>
            <Button
                text={"Beitreten"}
                onClick={async () => {
                    if (codeInput.length === 6) {
                        if (await joinLobby({ code: codeInput })) {
                            navigate("/join", {
                                state: { code: codeInput }
                            });
                        }
                    } else {
                        console.error("Code has to be 6 digits.")
                    }
                }}
            />
        </p>
    </>
}