import { Tick02Icon } from 'hugeicons-react'

interface CustomCheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
}

export default function CustomCheckbox({ checked, onChange, label }: CustomCheckboxProps) {
  return (
    <label
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        cursor: 'pointer',
        userSelect: 'none'
      }}
    >
      <div
        onClick={() => onChange(!checked)}
        style={{
          width: '18px',
          height: '18px',
          borderRadius: '4px',
          border: checked ? '2px solid #3b82f6' : '2px solid #334155',
          backgroundColor: checked ? '#3b82f6' : '#0f172a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s',
          cursor: 'pointer'
        }}
      >
        {checked && <Tick02Icon size={12} color="white" strokeWidth={3} />}
      </div>
      <span style={{ fontSize: '14px', color: '#cbd5e1' }}>{label}</span>
    </label>
  )
}
