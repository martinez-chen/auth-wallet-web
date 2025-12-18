import { useState } from 'react'
import { generateVerifyLink } from '../../api/api'

function VerifierMenu({ onNavigate, onBack, onVerifyLinkGenerated }) {
  const [loading, setLoading] = useState(false)

  const handleGenerateVerifyLink = async () => {
    setLoading(true)

    try {
      const data = await generateVerifyLink()
      onVerifyLinkGenerated(data)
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
          onClick={() => onNavigate('verifier-query')}
        >
          查詢驗證結果
        </button>
        <button
          className="btn btn-secondary btn-large"
          onClick={onBack}
        >
          返回首頁
        </button>
      </div>
    </div>
  )
}

export default VerifierMenu
