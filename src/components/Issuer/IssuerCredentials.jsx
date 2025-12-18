import { useState } from 'react'
import { getCredentialByTransactionId, revokeCredentials } from '../../api/api'

function IssuerCredentials({ onBack }) {
  const [transactionId, setTransactionId] = useState('')
  const [credential, setCredential] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleQuery = async (e) => {
    e.preventDefault()

    if (!transactionId.trim()) {
      alert('請輸入 Transaction ID')
      return
    }

    setLoading(true)

    try {
      const data = await getCredentialByTransactionId(transactionId)
      // API 返回格式：{ credential: "eyJqa..." }
      setCredential({
        transactionId: transactionId,
        jwt: data.credential
      })
    } catch (error) {
      console.error('Query credential failed:', error)
      alert(error.message || '查詢憑證失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  const handleRevoke = async () => {
    if (!credential?.transactionId) {
      alert('沒有可註銷的憑證')
      return
    }

    if (!confirm('確定要註銷此憑證嗎？')) {
      return
    }

    setLoading(true)

    try {
      // 使用 transactionId 作為憑證 ID
      const data = await revokeCredentials([credential.transactionId])
      alert(`成功註銷憑證`)
      // 清除顯示的憑證
      setCredential(null)
      setTransactionId('')
    } catch (error) {
      console.error('Revoke failed:', error)
      alert(error.message || '註銷失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>數位憑證明細</h1>

      <form onSubmit={handleQuery} className="form">
        <div className="form-group">
          <label htmlFor="transactionId">Transaction ID</label>
          <input
            type="text"
            id="transactionId"
            name="transactionId"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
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

      {credential && (
        <div className="result-container">
          <h2>憑證資訊</h2>
          <div className="credential-detail-view">
            <div className="detail-row">
              <strong>Transaction ID:</strong>
              <span>{credential.transactionId}</span>
            </div>
            <div className="detail-row">
              <strong>JWT Credential:</strong>
              <div className="jwt-display">{credential.jwt}</div>
            </div>
          </div>

          <div className="button-group">
            <button
              className="btn btn-danger"
              onClick={handleRevoke}
              disabled={loading}
            >
              {loading ? '註銷中...' : '註銷憑證'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default IssuerCredentials
