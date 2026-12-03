import { Routes, Route, Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage'
import BoardPage from './pages/BoardPage'
import { EditEntryPage } from './pages/EditEntryPage'
import { NewEntryPage } from './pages/NewEntryPage'
import { ContactsPage } from './pages/ContactsPage'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'
import { MainLayout } from './layouts/MainLayout'

function App() {
    return (
        <Routes>
          <Route path="/" element={<Navigate to="/board" replace />} />

          <Route element={<PublicRoute />} >
            <Route path="/auth" element={<AuthPage />} />
          </Route>

          <Route element={<ProtectedRoute />} >
            <Route element={<MainLayout />}>
              <Route path="/board" element={<BoardPage />} />
              <Route path="/new" element={<NewEntryPage />} />
              <Route path="/edit/:id" element={<EditEntryPage />} />
              <Route path="/contacts" element={<ContactsPage />} />
            </Route>
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default App