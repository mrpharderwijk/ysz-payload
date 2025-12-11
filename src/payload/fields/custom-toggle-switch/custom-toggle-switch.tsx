'use client'

import React from 'react'
import type { CheckboxFieldClientProps } from 'payload'
import { useField } from '@payloadcms/ui'

import './style.scss'

const baseClass = 'custom-toggle-switch'

type Props = CheckboxFieldClientProps

const CustomToggleSwitch: React.FC<Props> = (props) => {
  const { path, field, onChange } = props
  const { value, setValue } = useField({ path })

  const label = field?.label
  const required = field?.required

  const classes = ['field-type', 'checkbox', baseClass].filter(Boolean).join(' ')

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()

    setValue(!value)
  }

  return (
    <div className={classes}>
      {label && (
        <label htmlFor={path} className="field-label">
          {typeof label === 'string' ? label : String(label)}
          {required && <span className="required">*</span>}
        </label>
      )}
      <div className={`${baseClass}__wrapper`}>
        <button
          type="button"
          className={`${baseClass}__toggle ${value ? `${baseClass}__toggle--active` : ''}`}
          onClick={handleToggle}
          role="switch"
          aria-checked={!!value}
          aria-label={typeof label === 'string' ? label : 'Toggle'}
          aria-controls={path}
        >
          <span className={`${baseClass}__slider`} />
        </button>
        {label && (
          <span className={`${baseClass}__label-text`}>{value ? 'Enabled' : 'Disabled'}</span>
        )}
      </div>
    </div>
  )
}

export default CustomToggleSwitch
