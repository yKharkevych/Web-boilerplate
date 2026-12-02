import { Routes, Route, Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage'
import BoardPage from './pages/BoardPage'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'

function App() {
    return (
        <Routes>
          <Route path="/" element={<Navigate to="/board" replace />} />

          <Route element={<PublicRoute />} >
            <Route path="/auth" element={<AuthPage />} />
          </Route>

          <Route element={<ProtectedRoute />} >
            <Route path="/board" element={<BoardPage />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default App