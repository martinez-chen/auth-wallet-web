import { useState } from 'react'
import { queryVerifyResult } from '../../api/api'

function VerifierQuery({ onBack }) {
  const [txId, setTxId] = useState('')
  const [verifyResult, setVerifyResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!txId.trim()) {
      alert('請輸入 Transaction ID')
      return
    }

    setLoading(true)

    try {
      const data = await queryVerifyResult(txId)
      setVerifyResult(data)
    } catch (error) {
      console.error('Query verify result failed:', error)
      alert(error.message || '查詢驗證結果失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>查詢驗證結果</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="txId">Transaction ID</label>
          <input
            type="text"
            id="txId"
            name="txId"
            value={txId}
            onChange={(e) => setTxId(e.target.value)}
            required
            placeholder="請輸入 Transaction ID"
          />
        </div>

        <div className="button-group">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '查詢中...' : '查詢'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onBack}
          >
            返回菜單
          </button>
        </div>
      </form>

      {verifyResult && (
        <div className="result-container">
          <h2>驗證結果</h2>
          <div className="info-section">
            <p><strong>Transaction ID:</strong> {verifyResult.transaction_id}</p>
            <p><strong>驗證狀態:</strong> {verifyResult.verified ? '已驗證 ✓' : '未驗證 ✗'}</p>
            {verifyResult.timestamp && (
              <p><strong>時間:</strong> {verifyResult.timestamp}</p>
            )}
            {verifyResult.credential && (
              <div className="credential-detail">
                <p><strong>憑證內容:</strong></p>
                <pre>{JSON.stringify(verifyResult.credential, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default VerifierQuery
