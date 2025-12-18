import { useState } from 'react'
import './App.css'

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

function App() {
  // 視圖狀態
  const [view, setView] = useState('home')

  // 發行方狀態
  const [userInfo, setUserInfo] = useState(null)
  const [apiResponse, setApiResponse] = useState(null)

  // 認證方狀態
  const [verifyRequest, setVerifyRequest] = useState(null)

  // === 路由導航函數 ===
  const navigateTo = (viewName) => {
    setView(viewName)
  }

  const resetToHome = () => {
    setView('home')
    setUserInfo(null)
    setApiResponse(null)
    setVerifyRequest(null)
  }

  // === 發行方處理函數 ===
  const handleLoginSuccess = (data) => {
    setUserInfo(data)
    setView('issuer-menu')
  }

  const handleLogout = () => {
    setUserInfo(null)
    setView('home')
  }

  const handleApplySuccess = (data) => {
    setApiResponse(data)
    setView('issuer-apply-result')
  }

  // === 認證方處理函數 ===
  const handleVerifyLinkGenerated = (data) => {
    setVerifyRequest(data)
    setView('verifier-request')
  }

  // === 視圖渲染 ===

  // 首頁
  if (view === 'home') {
    return (
      <div className="container">
        <h1>數位皮夾 DEMO</h1>
        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={() => setView('issuer-login')}
          >
            我是發行方
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setView('verifier-menu')}
          >
            我是認證方
          </button>
        </div>
      </div>
    )
  }

  // === 發行方視圖 ===
  if (view === 'issuer-login') {
    return (
      <IssuerLogin
        onLoginSuccess={handleLoginSuccess}
        onBack={resetToHome}
      />
    )
  }

  if (view === 'issuer-menu') {
    return (
      <IssuerMenu
        userInfo={userInfo}
        onNavigate={navigateTo}
        onLogout={handleLogout}
      />
    )
  }

  if (view === 'issuer-apply') {
    return (
      <IssuerApply
        onApplySuccess={handleApplySuccess}
        onBack={() => setView('issuer-menu')}
      />
    )
  }

  if (view === 'issuer-apply-result') {
    return (
      <IssuerApplyResult
        apiResponse={apiResponse}
        onBack={() => setView('issuer-menu')}
      />
    )
  }

  if (view === 'issuer-credentials') {
    return (
      <IssuerCredentials
        onBack={() => setView('issuer-menu')}
      />
    )
  }

  // === 認證方視圖 ===
  if (view === 'verifier-menu') {
    return (
      <VerifierMenu
        onNavigate={navigateTo}
        onBack={resetToHome}
        onVerifyLinkGenerated={handleVerifyLinkGenerated}
      />
    )
  }

  if (view === 'verifier-request') {
    return (
      <VerifierRequest
        verifyRequest={verifyRequest}
        onBack={() => setView('verifier-menu')}
      />
    )
  }

  if (view === 'verifier-query') {
    return (
      <VerifierQuery
        onBack={() => setView('verifier-menu')}
      />
    )
  }

  return null
}

export default App
