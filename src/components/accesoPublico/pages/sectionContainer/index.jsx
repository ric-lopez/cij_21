import React from 'react'
import './sectionContainer.css'

const index = (props) => {
  const { children, className = '' } = props;
  return (
    <div className={`containerScroll ${className}`} id='myScroll'>
      {children}
    </div>
  )
}

export default index
