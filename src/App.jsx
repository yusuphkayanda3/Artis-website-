import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import Overview from './pages/admin/Overview'
import QuotesPage from './pages/admin/QuotesPage'
import VisitorsPage from './pages/admin/VisitorsPage'
import ChatsPage from './pages/admin/ChatsPage'
import { adminToken } from './lib/api'

function RequireAdmin() {
  if (!adminToken()) return <Navigate to="/admin/login" replace />
  return <AdminLayout />
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<RequireAdmin />}>
        <Route index element={<Overview />} />
        <Route path="quotes" element={<QuotesPage />} />
        <Route path="visitors" element={<VisitorsPage />} />
        <Route path="chats" element={<ChatsPage />} />
      </Route>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
