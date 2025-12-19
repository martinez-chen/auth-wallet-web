import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { queryVerifyResult } from '../../api/api'

function VerifierQuery() {
  const navigate = useNavigate()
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
      console.log('Query verify result:', data)
      setVerifyResult(data)
    } catch (error) {
      console.error('Query verify result failed:', error)
      alert(error.message || '查詢驗證結果失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setVerifyResult(null)
    setTxId('')
  }

  return (
    <div className="container">
      <h1>查詢驗證結果</h1>

      {/* 查詢表單 - 只在沒有結果時顯示 */}
      {!verifyResult && (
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
            onClick={() => navigate('/verifier/menu')}
          >
            返回菜單
          </button>
        </div>
        </form>
      )}

      {/* 查詢結果 */}
      {verifyResult && (
        <div className="result-container">
          <h2>驗證結果</h2>

          {/* 基本資訊 */}
          <div className="info-section">
            <p><strong>Transaction ID:</strong> {verifyResult.transactionId}</p>
            <p>
              <strong>驗證狀態:</strong>{' '}
              <span style={{ color: verifyResult.verifyResult ? 'green' : 'red' }}>
                {verifyResult.verifyResult ? '已驗證 ✓' : '未驗證 ✗'}
              </span>
            </p>
            {verifyResult.resultDescription && (
              <p><strong>結果說明:</strong> {verifyResult.resultDescription}</p>
            )}
          </div>

          {/* 憑證資料 */}
          {verifyResult.data && verifyResult.data.length > 0 && (
            <div className="credential-section">
              <h3>憑證內容</h3>
              {verifyResult.data.map((credential, credIndex) => (
                <div key={credIndex} className="credential-item">
                  <h4>憑證類型: {credential.credentialType}</h4>
                  {credential.claims && credential.claims.length > 0 && (
                    <div className="claims-table">
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                          <tr style={{ backgroundColor: '#f0f0f0' }}>
                            <th style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'left' }}>欄位名稱</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'left' }}>值</th>
                          </tr>
                        </thead>
                        <tbody>
                          {credential.claims.map((claim, claimIndex) => (
                            <tr key={claimIndex}>
                              <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                                {claim.cname || claim.ename}
                              </td>
                              <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                                {claim.value}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 操作按鈕 */}
          <div className="button-group">
            <button
              className="btn btn-primary"
              onClick={handleReset}
            >
              重新查詢
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/verifier/menu')}
            >
              返回菜單
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default VerifierQuery
