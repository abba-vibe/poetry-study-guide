'use client'

import { useState } from 'react'
import type { DeviceType } from '@/lib/types'
import { DEVICE_COLORS } from '@/lib/deviceColors'

interface Props {
  devices: DeviceType[]
  activeDevice: DeviceType | null
  onToggle: (device: DeviceType | null) => void
}

export function DeviceLegend({ devices, activeDevice, onToggle }: Props) {
  return (
    <div>
      <p
        className="text-xs font-semibold mb-3"
        style={{
          color: '#7a6e62',
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        Literary Devices
      </p>
      <div className="flex flex-wrap gap-2">
        {devices.map((device) => {
          const colors = DEVICE_COLORS[device]
          const isActive = activeDevice === device
          return (
            <button
              key={device}
              onClick={() => onToggle(isActive ? null : device)}
              className="device-badge transition-all"
              style={{
                color: colors.text,
                borderColor: colors.border,
                backgroundColor: isActive ? colors.bg : 'transparent',
                opacity: activeDevice && !isActive ? 0.4 : 1,
              }}
            >
              {colors.label}
            </button>
          )
        })}
      </div>
      {activeDevice && (
        <p
          className="mt-3 text-xs leading-relaxed"
          style={{ color: '#b8a898', fontFamily: 'Inter, sans-serif' }}
        >
          <strong style={{ color: DEVICE_COLORS[activeDevice].text }}>
            {DEVICE_COLORS[activeDevice].label}:
          </strong>{' '}
          {DEVICE_COLORS[activeDevice].definition}
        </p>
      )}
    </div>
  )
}
