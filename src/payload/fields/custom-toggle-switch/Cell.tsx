import React from 'react'
import type { DefaultCellComponentProps } from 'payload'

const Cell: React.FC<DefaultCellComponentProps> = ({ cellData }) => {
  const value = cellData as boolean

  return (
    <div className="custom-toggle-switch-cell">
      <span
        className={`custom-toggle-switch-cell__indicator ${value ? 'custom-toggle-switch-cell__indicator--active' : ''}`}
      >
        {value ? '✓' : '✗'}
      </span>
      <span className="custom-toggle-switch-cell__text">{value ? 'Yes' : 'No'}</span>
    </div>
  )
}

export default Cell
