import { useState } from 'react'
import '../App.css'
import Button from '../components/Button'
import Input from '../components/Input'
import Logo from '../components/Logo'
import { joinLobby } from '../services/joinService'

export default function JoinPage() {
    const [codeInput, setCodeInput] = useState('');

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
                onClick={() => {
                    if(codeInput.length === 6) {
                        console.log(joinLobby({ code: codeInput }))
                    } else {
                        console.error("Code has to be 6 digits.")
                    }
                }}
            />
        </p>
    </>
}