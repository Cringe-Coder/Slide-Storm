import { Route, Routes } from 'react-router'
import JoinPage from './pages/JoinPage'

function App() {

    return (
        <Routes>
            <Route path='/' element={<JoinPage />} />
        </Routes>
    )
}

export default App
