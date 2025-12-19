import { createContext, useContext, useState } from 'react'

// 創建全局狀態 Context
const AppContext = createContext()

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}

export function AppProvider({ children }) {
  // 發行方狀態
  const [userInfo, setUserInfo] = useState(null)
  const [apiResponse, setApiResponse] = useState(null)

  // 認證方狀態
  const [verifyRequest, setVerifyRequest] = useState(null)

  const value = {
    userInfo,
    setUserInfo,
    apiResponse,
    setApiResponse,
    verifyRequest,
    setVerifyRequest,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
