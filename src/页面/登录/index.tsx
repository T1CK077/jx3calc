import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import antdTheme from 'antd/es/theme'
import styles from './index.module.less'
import useQuery from '@/hooks/use-query'
import 心法切换弹窗 from '@/功能模块/心法切换/心法切换弹窗'

const App: React.FC = () => {
  const navigate = useNavigate()
  const urlXf = useQuery('xf')
  const urlCode = useQuery('code')
  const [心法弹窗展示, 设置心法弹窗展示] = useState(false)

  // 选择心法后页面重新加载，urlXf 有值时自动跳转到计算器
  useEffect(() => {
    if (urlXf) {
      const query: string[] = [`xf=${urlXf}`]
      if (urlCode) {
        query.push(`code=${urlCode}`)
      }
      navigate(`/dps?${query.join('&')}`)
    }
  }, [urlXf])

  return (
    <ConfigProvider
      theme={{
        algorithm: antdTheme.darkAlgorithm,
        token: {
          colorBgBase: '#080808',
          colorBgContainer: '#0c0c0c',
          colorBgElevated: '#111111',
          colorBgLayout: '#080808',
        },
      }}
    >
      <div className={styles.wrapper}>
        <div className={styles.content}>
          <div className={styles.login}>
            <h1 className={styles.title}>剑网3 DPS配装计算器</h1>
            <button className={styles.enterBtn} onClick={() => 设置心法弹窗展示(true)}>
              选择心法
            </button>
          </div>
        </div>
        <心法切换弹窗 open={心法弹窗展示} onCancel={() => 设置心法弹窗展示(false)} titleText='选择心法' />
      </div>
    </ConfigProvider>
  )
}

export default App
