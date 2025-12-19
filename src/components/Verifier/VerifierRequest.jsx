import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../../contexts/AppContext'

function VerifierRequest() {
  const navigate = useNavigate()
  const { verifyRequest } = useAppContext()
  const [timeRemaining, setTimeRemaining] = useState(300) // 5 分鐘 = 300 秒
  const [isExpired, setIsExpired] = useState(false)

  useEffect(() => {
    // 重置計時器當 verifyRequest 改變時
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
  }, [verifyRequest])

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('已複製到剪貼板')
    }).catch(() => {
      alert('複製失敗')
    })
  }

  // 支援不同的欄位名稱
  const authUrl = verifyRequest?.authUri || verifyRequest?.url
  const qrCodeImage = verifyRequest?.qrcodeImage || verifyRequest?.qrCode

  return (
    <div className="container">
      <h1>認證連結</h1>
      <div className="result-container">
        {/* Transaction ID */}
        {verifyRequest?.transactionId && (
          <div className="info-section">
            <p><strong>Transaction ID:</strong> {verifyRequest.transactionId}</p>
          </div>
        )}

        {/* 倒數計時 */}
        <div className="info-section">
          <p>
            <strong>有效時間:</strong>{' '}
            <span style={{ color: isExpired ? 'red' : timeRemaining < 60 ? 'orange' : 'inherit' }}>
              {isExpired ? '已過期' : formatTime(timeRemaining)}
            </span>
          </p>
        </div>

        {/* 左右分割布局：認證 URL（左）+ QR Code（右） */}
        {!isExpired && (
          <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
            {/* 左側：認證 URL */}
            {authUrl && (
              <div style={{ flex: 1 }}>
                <h3>認證連結</h3>
                <div className="info-section">
                  <p><strong>認證 URL:</strong></p>
                  <div className="url-display" style={{
                    wordBreak: 'break-all',
                    padding: '10px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '4px',
                    marginBottom: '10px'
                  }}>
                    {authUrl}
                  </div>
                  <button
                    className="btn btn-copy"
                    onClick={() => handleCopyToClipboard(authUrl)}
                  >
                    複製連結
                  </button>
                </div>
              </div>
            )}

            {/* 右側：QR Code */}
            {qrCodeImage && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h3>QR Code</h3>
                <div className="qr-section">
                  <img
                    src={qrCodeImage}
                    alt="QR Code"
                    className="qr-code"
                    style={{ maxWidth: '100%' }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* 過期提示 */}
        {isExpired && (
          <div className="info-section" style={{ color: 'red', textAlign: 'center' }}>
            <p><strong>此認證連結已過期，請重新生成</strong></p>
          </div>
        )}

        <div className="button-group">
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/verifier/menu')}
          >
            返回菜單
          </button>
        </div>
      </div>
    </div>
  )
}

export default VerifierRequest
