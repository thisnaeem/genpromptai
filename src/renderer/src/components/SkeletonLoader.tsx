const styles = {
  skeleton: {
    marginBottom: '8px',
    padding: '16px',
    borderRadius: '8px',
    border: '1px solid #1e293b',
    backgroundColor: '#0f172a',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px'
  },
  skeletonIndex: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: '#1e293b',
    animation: 'pulse 1.5s ease-in-out infinite'
  },
  skeletonText: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px'
  },
  skeletonLine: (width: string) => ({
    height: '14px',
    borderRadius: '4px',
    backgroundColor: '#1e293b',
    width,
    animation: 'pulse 1.5s ease-in-out infinite'
  })
}

interface SkeletonLoaderProps {
  count?: number
}

export default function SkeletonLoader({ count = 3 }: SkeletonLoaderProps) {
  return (
    <>
      <style>
        {`
          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }
        `}
      </style>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} style={styles.skeleton}>
          <div style={styles.skeletonIndex} />
          <div style={styles.skeletonText}>
            <div style={styles.skeletonLine('100%')} />
            <div style={styles.skeletonLine('85%')} />
            <div style={styles.skeletonLine('70%')} />
          </div>
        </div>
      ))}
    </>
  )
}
