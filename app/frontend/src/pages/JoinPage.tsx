import { useState } from 'react'
import '../App.css'
import Button from '../components/Button'
import Input from '../components/Input'
import Logo from '../components/Logo'
import { joinLobby } from '../services/joinService'
import { useNavigate } from 'react-router'
import Loading from '../components/Loading'

export default function JoinPage() {
    const [codeInput, setCodeInput] = useState('');
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    return <>
        {isLoading && <Loading />}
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

                        setIsLoading(true);
                        try {
                            await joinLobby({ code: codeInput })
                            navigate("/join", {
                                state: { code: codeInput }
                            });
                        } catch (e: unknown) {
                            if (e instanceof Error) {
                                console.error(e.message)
                            }
                        } finally {
                            setIsLoading(false);
                        }

                    } else {
                        console.error("Code has to be 6 digits.")
                    }
                }}
            />
        </p>
    </>
}