import { useState } from 'react'
import { login } from '../../api/api'

function IssuerLogin({ onLoginSuccess, onBack }) {
  const [loginData, setLoginData] = useState({
    employee_number: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const data = await login(loginData)
      onLoginSuccess(data)
    } catch (error) {
      console.error('Login failed:', error)
      alert(error.message || '登入失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>員工登入</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="login_employee_number">員工編號</label>
          <input
            type="text"
            id="login_employee_number"
            name="employee_number"
            value={loginData.employee_number}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">密碼</label>
          <input
            type="password"
            id="password"
            name="password"
            value={loginData.password}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="button-group">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '登入中...' : '登入'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onBack}
          >
            返回
          </button>
        </div>
      </form>
    </div>
  )
}

export default IssuerLogin
