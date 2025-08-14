import { Route, Routes } from 'react-router'
import JoinPage from './pages/JoinPage'
import EnterNicknamePage from './pages/EnterNicknamePage'

function App() {

    return (
        <Routes>
            <Route path='/' element={<JoinPage />} />
            <Route path='/join' element={<EnterNicknamePage />} />
        </Routes>
    )
}

export default App
