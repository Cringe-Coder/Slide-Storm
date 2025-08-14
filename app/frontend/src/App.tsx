import './App.css'
import Button from './components/Button'
import Input from './components/Input'
import Logo from './components/Logo'

function App() {
    return (
        <>
            <p>
                <Logo />
            </p>
            <p>
                <Input
                    type="number"
                    placeholder="123456"
                />
            </p>
            <p>
                <Button
                    text={"Beitreten"}
                    onClick={() => {
                        console.log('asdf')
                    }}
                />
            </p>
        </>
    )
}

export default App
