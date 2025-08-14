import { useState } from 'react'
import '../App.css'
import Button from '../components/Button'
import Input from '../components/Input'
import Logo from '../components/Logo'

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
                    console.log(codeInput)
                }}
            />
        </p>
    </>
}