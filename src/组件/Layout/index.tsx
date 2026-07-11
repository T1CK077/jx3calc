import React, { memo } from 'react'
import './index.css'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = (props) => {
  const { children } = props

  return (
    <div className='layout' translate='no'>
      <div className='layout-wrapper'>{children}</div>
    </div>
  )
}

export default memo(Layout)
