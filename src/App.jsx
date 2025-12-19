import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import './App.css'
import { AppProvider } from './contexts/AppContext'

// 發行方組件
import IssuerLogin from './components/Issuer/IssuerLogin'
import IssuerMenu from './components/Issuer/IssuerMenu'
import IssuerApply from './components/Issuer/IssuerApply'
import IssuerApplyResult from './components/Issuer/IssuerApplyResult'
import IssuerCredentials from './components/Issuer/IssuerCredentials'

// 認證方組件
import VerifierMenu from './components/Verifier/VerifierMenu'
import VerifierRequest from './components/Verifier/VerifierRequest'
import VerifierQuery from './components/Verifier/VerifierQuery'

// 首頁組件
function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="container">
      <h1>數位皮夾 DEMO</h1>
      <div className="button-group">
        <button
          className="btn btn-primary"
          onClick={() => navigate('/issuer/login')}
        >
          我是發行方
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/verifier/menu')}
        >
          我是認證方
        </button>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          {/* 首頁 */}
          <Route path="/" element={<HomePage />} />

          {/* 發行方路由 */}
          <Route path="/issuer/login" element={<IssuerLogin />} />
          <Route path="/issuer/menu" element={<IssuerMenu />} />
          <Route path="/issuer/apply" element={<IssuerApply />} />
          <Route path="/issuer/apply-result" element={<IssuerApplyResult />} />
          <Route path="/issuer/credentials" element={<IssuerCredentials />} />

          {/* 認證方路由 */}
          <Route path="/verifier/menu" element={<VerifierMenu />} />
          <Route path="/verifier/request" element={<VerifierRequest />} />
          <Route path="/verifier/query" element={<VerifierQuery />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  )
}

export default App
