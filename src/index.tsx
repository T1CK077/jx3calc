import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes, useNavigate, useLocation } from 'react-router-dom'
import './style/base.css'

const 登录 = React.lazy(() => import('./页面/登录'))
const 计算器 = React.lazy(() => import('./页面/计算器'))

const checkLogin = () => {
  // 开源仓库不包含加密函数，请自行实现
  return true
}

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const isLogin = checkLogin()

  if (!isLogin) {
    const code = new URLSearchParams(location.search).get('code')
    const xf = new URLSearchParams(location.search).get('xf')
    navigate(`/?code=${code || ''}&xf=${xf || ''}`, { replace: true })
    return null
  }
  return <>{children}</>
}

const App = () => (
  <React.Suspense fallback={<div />}>
    <Routes>
      <Route path='/' element={<登录 />} />
      <Route
        path='/dps'
        element={
          <ProtectedRoute>
            <计算器 />
          </ProtectedRoute>
        }
      />
    </Routes>
  </React.Suspense>
)

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
