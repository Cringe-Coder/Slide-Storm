import { Route, Routes } from 'react-router'
import JoinPage from './pages/JoinPage'
import EnterNicknamePage from './pages/EnterNicknamePage'
import Header from './components/Header'
import CreateQuizPage from './pages/CreateQuizPage'
import WaitingRoomPage from './pages/WaitingRoomPage'

function App() {

    return (
        <>
            <Header />
            <Routes>
                <Route path='/' element={<JoinPage />} />
                <Route path='/join' element={<EnterNicknamePage />} />
                <Route path='/create' element={<CreateQuizPage />} />
                <Route path='/lobby' element={<WaitingRoomPage />} />
            </Routes>
        </>
    )
}

export default App
