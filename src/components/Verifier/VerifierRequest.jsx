function VerifierRequest({ verifyRequest, onBack }) {
  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('已複製到剪貼板')
    }).catch(() => {
      alert('複製失敗')
    })
  }

  return (
    <div className="container">
      <h1>認證連結</h1>
      <div className="result-container">
        {verifyRequest?.url && (
          <div className="info-section">
            <p><strong>認證 URL:</strong></p>
            <div className="url-display">
              {verifyRequest.url}
            </div>
            <button
              className="btn btn-copy"
              onClick={() => handleCopyToClipboard(verifyRequest.url)}
            >
              複製連結
            </button>
          </div>
        )}

        {verifyRequest?.qrCode && (
          <div className="qr-section">
            <h2>QR Code</h2>
            <img
              src={verifyRequest.qrCode}
              alt="QR Code"
              className="qr-code"
            />
          </div>
        )}

        <div className="button-group">
          <button
            className="btn btn-secondary"
            onClick={onBack}
          >
            返回菜單
          </button>
        </div>
      </div>
    </div>
  )
}

export default VerifierRequest
