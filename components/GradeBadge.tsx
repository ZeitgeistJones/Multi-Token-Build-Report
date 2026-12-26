import { gradeColor } from '@/lib/gradeLetters'

interface Props {
  letter: string | null
  size?: 'sm' | 'md' | 'lg' | 'hero'
  label?: string
}

const SIZES = {
  sm: { fontSize: '13px', padding: '2px 8px', minWidth: '32px' },
  md: { fontSize: '18px', padding: '4px 10px', minWidth: '42px' },
  lg: { fontSize: '28px', padding: '6px 12px', minWidth: '56px' },
  hero: { fontSize: '52px', padding: '8px 16px', minWidth: '88px' },
} as const

export default function GradeBadge({ letter, size = 'md', label }: Props) {
  const color = letter ? gradeColor(letter) : 'var(--text-muted)'
  const dims = SIZES[size]
  return (
    <span
      className="grade-badge"
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: dims.minWidth,
          padding: dims.padding,
          border: `2px solid ${color}`,
          borderRadius: 'var(--radius)',
          color,
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          fontSize: dims.fontSize,
          lineHeight: 1,
          background: 'var(--surface-1)',
        }}
      >
        {letter ?? '—'}
      </span>
      {label ? (
        <span
          style={{
            fontSize: '10px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          {label}
        </span>
      ) : null}
    </span>
  )
}
