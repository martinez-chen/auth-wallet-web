import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCredentialByTransactionId, revokeCredentials } from '../../api/api'

function IssuerCredentials() {
  const navigate = useNavigate()
  const [transactionId, setTransactionId] = useState('')
  const [credential, setCredential] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showQueryForm, setShowQueryForm] = useState(true)

  // JWT 解碼函數
  const decodeJWT = (token) => {
    try {
      const parts = token.split('.')
      if (parts.length !== 3) {
        return null
      }

      const header = JSON.parse(atob(parts[0]))
      const payload = JSON.parse(atob(parts[1]))

      return {
        header,
        payload,
        signature: parts[2]
      }
    } catch (error) {
      console.error('JWT decode failed:', error)
      return null
    }
  }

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
      const jwtString = data.credential
      const decoded = decodeJWT(jwtString)

      setCredential({
        transactionId: transactionId,
        jwt: jwtString,
        decoded: decoded
      })

      // 查詢成功後收起表單
      setShowQueryForm(false)
    } catch (error) {
      console.error('Query credential failed:', error)
      alert(error.message || '查詢憑證失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  const handleRevoke = async () => {
    if (!credential?.decoded?.payload?.jti) {
      alert('無法取得憑證 ID')
      return
    }

    if (!confirm('確定要註銷此憑證嗎？')) {
      return
    }

    setLoading(true)

    try {
      // 從 jti 中提取 credential ID
      // jti 格式: "https://issuer-vc.wallet.gov.tw/api/credential/84de3da4-ffe2-4bb9-b402-1af021e1a731"
      const jti = credential.decoded.payload.jti
      const credentialId = jti.split('/credential/')[1]

      if (!credentialId) {
        throw new Error('無法解析憑證 ID')
      }

      await revokeCredentials([credentialId])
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

      {/* 查詢表單區域 - 可收起 */}
      {!credential && (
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
              onClick={() => navigate('/issuer/menu')}
            >
              返回菜單
            </button>
          </div>
        </form>
      )}

      {/* 查詢成功後顯示收起的查詢按鈕 */}
      {credential && !showQueryForm && (
        <div className="query-toggle-section">
          <button
            className="btn btn-outline"
            onClick={() => setShowQueryForm(true)}
          >
            📝 重新查詢
          </button>
        </div>
      )}

      {/* 收起狀態下的查詢表單 */}
      {credential && showQueryForm && (
        <div className="collapsed-form">
          <form onSubmit={handleQuery} className="form-compact">
            <div className="form-group-inline">
              <label htmlFor="transactionId2">Transaction ID</label>
              <input
                type="text"
                id="transactionId2"
                name="transactionId"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                required
                placeholder="請輸入 Transaction ID"
              />
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                disabled={loading}
              >
                {loading ? '查詢中...' : '查詢'}
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setShowQueryForm(false)}
              >
                收起
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 憑證資訊區域 - 左右布局 */}
      {credential && (
        <div className="credential-display-container">
          <div className="credential-split-view">
            {/* 左側：原始資訊 */}
            <div className="credential-left">
              <h3>原始資訊</h3>
              <div className="info-block">
                <div className="info-label">Transaction ID</div>
                <div className="info-value">{credential.transactionId}</div>
              </div>
              <div className="info-block">
                <div className="info-label">JWT Credential</div>
                <div className="jwt-display-large">{credential.jwt}</div>
              </div>
            </div>

            {/* 右側：解碼後的資訊 */}
            <div className="credential-right">
              <h3>解碼資訊</h3>
              {credential.decoded ? (
                <>
                  <div className="decoded-section">
                    <h4>Header</h4>
                    <pre className="json-display">
                      {JSON.stringify(credential.decoded.header, null, 2)}
                    </pre>
                  </div>
                  <div className="decoded-section">
                    <h4>Payload</h4>
                    <pre className="json-display">
                      {JSON.stringify(credential.decoded.payload, null, 2)}
                    </pre>
                  </div>
                  <div className="decoded-section">
                    <h4>Signature</h4>
                    <div className="signature-display">
                      {credential.decoded.signature}
                    </div>
                  </div>
                </>
              ) : (
                <p className="error-message">JWT 解碼失敗</p>
              )}
            </div>
          </div>

          {/* 操作按鈕區域 */}
          <div className="button-group">
            <button
              className="btn btn-danger"
              onClick={handleRevoke}
              disabled={loading}
            >
              {loading ? '註銷中...' : '註銷憑證'}
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/issuer/menu')}
            >
              返回菜單
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default IssuerCredentials
