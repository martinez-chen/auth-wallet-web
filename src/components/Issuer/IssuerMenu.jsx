import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../../contexts/AppContext'

function IssuerMenu() {
  const navigate = useNavigate()
  const { userInfo, setUserInfo } = useAppContext()

  const handleLogout = () => {
    setUserInfo(null)
    navigate('/')
  }

  return (
    <div className="container">
      <h1>發行方功能</h1>
      {userInfo && (
        <div className="user-info">
          <p>歡迎，{userInfo.name} ({userInfo.employee_number})</p>
        </div>
      )}
      <div className="menu-grid">
        <button
          className="btn btn-primary btn-large"
          onClick={() => navigate('/issuer/apply')}
        >
          數位憑證申請
        </button>
        <button
          className="btn btn-primary btn-large"
          onClick={() => navigate('/issuer/credentials')}
        >
          數位憑證明細
        </button>
        <button
          className="btn btn-secondary btn-large"
          onClick={handleLogout}
        >
          登出
        </button>
      </div>
    </div>
  )
}

export default IssuerMenu
