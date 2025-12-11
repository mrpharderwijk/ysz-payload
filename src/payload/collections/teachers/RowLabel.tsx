'use client'
import { Header, Teacher } from '@/payload-types'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

// Helper to format time strings as HH:mm
import dayjs from 'dayjs'

function formatTime(time?: string) {
  if (!time) {
    return ''
  }
  // dayjs will parse a time string like "12:34" correctly
  return dayjs(time, 'HH:mm').format('HH:mm')
}

export const RowLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<NonNullable<Teacher['classesTimetable']>[number]>()

  const label = data?.data?.day
    ? `Day ${data.rowNumber !== undefined ? data.rowNumber + 1 : ''}: ${data?.data?.day} ${formatTime(data?.data?.startTime)} - ${formatTime(data?.data?.endTime)}`
    : 'Day'

  return <div>{label}</div>
}
