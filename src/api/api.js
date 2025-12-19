const API_BASE_URL = 'http://localhost:8080'

// 員工登入
export const login = async (loginData) => {
  const response = await fetch(`${API_BASE_URL}/api/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(loginData)
  })

  if (!response.ok) {
    // 以 HTTP status 判斷失敗原因
    if (response.status === 401) {
      throw new Error('帳號或密碼錯誤')
    }
    if (response.status === 403) {
      throw new Error('帳號已被鎖定')
    }
    throw new Error('登入失敗')
  }

  // 只有成功才 parse body
  return await response.json()
}

// 數位憑證申請
export const applyCard = async (formData) => {
  const response = await fetch(`${API_BASE_URL}/api/apply-card`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
  })

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error('申請資料格式錯誤')
    }
    if (response.status === 409) {
      throw new Error('憑證已存在')
    }
    throw new Error('申請失敗，請稍後再試')
  }

  return await response.json()
}

// 查看憑證明細 (根據 transactionId)
export const getCredentialByTransactionId = async (transactionId) => {
  const response = await fetch(`${API_BASE_URL}/api/credentials/${transactionId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  })

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('未登入或登入已過期')
    }
    if (response.status === 404) {
      throw new Error('查無此 Transaction ID 的憑證資料')
    }
    if (response.status === 400) {
      throw new Error('Transaction ID 格式錯誤')
    }
    throw new Error('載入憑證失敗')
  }

  return await response.json()
}

// 註銷憑證
export const revokeCredentials = async (credentialIds) => {
  const response = await fetch(`${API_BASE_URL}/api/revoke`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ credential_ids: credentialIds })
  })

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error('請選擇要註銷的憑證')
    }
    if (response.status === 401) {
      throw new Error('未登入或登入已過期')
    }
    if (response.status === 404) {
      throw new Error('憑證不存在')
    }
    throw new Error('註銷失敗')
  }

  return await response.json()
}

// 生成認證連結
export const generateVerifyLink = async () => {
  const response = await fetch(`${API_BASE_URL}/api/verifier/qrcode`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  })

  if (!response.ok) {
    if (response.status === 500) {
      throw new Error('伺服器錯誤，請稍後再試')
    }
    throw new Error('生成認證連結失敗')
  }

  return await response.json()
}

// 查詢驗證結果
export const queryVerifyResult = async (transactionId) => {
  const response = await fetch(`${API_BASE_URL}/api/verifier/result`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ transactionId })
  })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('查無此 Transaction ID')
    }
    if (response.status === 400) {
      throw new Error('Transaction ID 格式錯誤')
    }
    throw new Error('查詢失敗')
  }

  return await response.json()
}
