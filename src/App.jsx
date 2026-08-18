import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { RoleProvider } from './context/RoleContext.jsx'
import EntryPage from './pages/EntryPage.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import ChecklistDetail from './pages/ChecklistDetail.jsx'
import TemplateEditor from './pages/TemplateEditor.jsx'

function App() {
  return (
    <RoleProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EntryPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/template" element={<TemplateEditor />} />
          <Route path="/checklist/:code" element={<ChecklistDetail />} />
        </Routes>
      </BrowserRouter>
    </RoleProvider>
  )
}

export default App
