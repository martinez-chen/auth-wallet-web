import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../../contexts/AppContext'

function IssuerApplyResult() {
  const navigate = useNavigate()
  const { apiResponse } = useAppContext()
  const [timeRemaining, setTimeRemaining] = useState(300) // 5 分鐘 = 300 秒
  const [isExpired, setIsExpired] = useState(false)

  useEffect(() => {
    // 重置計時器當 apiResponse 改變時
    setTimeRemaining(300)
    setIsExpired(false)

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsExpired(true)
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [apiResponse])

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const handleDeepLink = () => {
    if (apiResponse?.deepLink) {
      window.location.href = apiResponse.deepLink
    }
  }

  return (
    <div className="container">
      <h1>申請結果</h1>
      <div className="result-container">
        <div className="info-section">
          <p><strong>Transaction ID:</strong> {apiResponse?.transactionId || apiResponse?.transaction}</p>
        </div>

        {/* 倒數計時 */}
        <div className="info-section">
          <p>
            <strong>有效時間:</strong>{' '}
            <span style={{ color: isExpired ? 'red' : timeRemaining < 60 ? 'orange' : 'inherit' }}>
              {isExpired ? '已過期' : formatTime(timeRemaining)}
            </span>
          </p>
        </div>

        {/* QR Code - 只在未過期時顯示 */}
        {apiResponse?.qrCode && !isExpired && (
          <div className="qr-section">
            <h2>QR Code</h2>
            <img
              src={apiResponse.qrCode}
              alt="QR Code"
              className="qr-code"
            />
          </div>
        )}

        {/* 過期提示 */}
        {isExpired && (
          <div className="info-section" style={{ color: 'red', textAlign: 'center' }}>
            <p><strong>此 QR Code 已過期，請重新申請</strong></p>
          </div>
        )}

        <div className="button-group">
          {apiResponse?.deepLink && !isExpired && (
            <button
              className="btn btn-primary"
              onClick={handleDeepLink}
            >
              打開 Deep Link
            </button>
          )}
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/issuer/menu')}
          >
            返回菜單
          </button>
        </div>
      </div>
    </div>
  )
}

export default IssuerApplyResult
