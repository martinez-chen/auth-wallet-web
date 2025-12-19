import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { generateVerifyLink } from '../../api/api'
import { useAppContext } from '../../contexts/AppContext'

function VerifierMenu() {
  const navigate = useNavigate()
  const { setVerifyRequest } = useAppContext()
  const [loading, setLoading] = useState(false)

  const handleGenerateVerifyLink = async () => {
    setLoading(true)

    try {
      const data = await generateVerifyLink()
      setVerifyRequest(data)
      navigate('/verifier/request')
    } catch (error) {
      console.error('Generate verify link failed:', error)
      alert(error.message || '生成認證連結失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>認證方功能</h1>
      <div className="menu-grid">
        <button
          className="btn btn-primary btn-large"
          onClick={handleGenerateVerifyLink}
          disabled={loading}
        >
          {loading ? '生成中...' : '提供認證連結'}
        </button>
        <button
          className="btn btn-primary btn-large"
          onClick={() => navigate('/verifier/query')}
        >
          查詢驗證結果
        </button>
        <button
          className="btn btn-secondary btn-large"
          onClick={() => navigate('/')}
        >
          返回首頁
        </button>
      </div>
    </div>
  )
}

export default VerifierMenu
