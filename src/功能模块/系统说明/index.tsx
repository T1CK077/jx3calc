import React from 'react'
import 当前版本 from './当前版本'
import styles from './index.module.less'
import './index.css'

function 顶部说明() {
  return (
    <>
      <h1 className={'title-tip'}>
        <span className={styles.label}></span>
      </h1>
      <当前版本 />
    </>
  )
}

export default 顶部说明
