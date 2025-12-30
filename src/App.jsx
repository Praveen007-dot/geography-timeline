import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Unit1 from './pages/Unit1'
import Unit2 from './pages/Unit2'
import Unit3 from './pages/Unit3'
import Summary from './pages/Summary'

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/unit-1" element={<Unit1 />} />
                <Route path="/unit-2" element={<Unit2 />} />
                <Route path="/unit-3" element={<Unit3 />} />
                <Route path="/summary" element={<Summary />} />
            </Routes>
        </Layout>
    )
}

export default App
