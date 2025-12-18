function IssuerApplyResult({ apiResponse, onBack }) {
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

        {apiResponse?.qrCode && (
          <div className="qr-section">
            <h2>QR Code</h2>
            <img
              src={apiResponse.qrCode}
              alt="QR Code"
              className="qr-code"
            />
          </div>
        )}

        <div className="button-group">
          {apiResponse?.deepLink && (
            <button
              className="btn btn-primary"
              onClick={handleDeepLink}
            >
              打開 Deep Link
            </button>
          )}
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

export default IssuerApplyResult
