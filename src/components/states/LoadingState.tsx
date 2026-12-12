export interface LoadingStateProps {
  message?: string;
}

export function LoadingState({
  message = 'Loading workspace data...',
}: LoadingStateProps) {
  return (
    <section
      className="card"
      aria-busy="true"
      aria-live="polite"
      aria-label={message}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
          gap: '12px',
        }}
      >
        <div
          className="skeleton-box"
          style={{ width: '210px', height: '24px' }}
        />
        <span className="badge badge--neutral">{message}</span>
      </div>

      <div className="loading-grid">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            style={{
              padding: '16px',
              borderRadius: '14px',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-bg-elevated)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div
              className="skeleton-box"
              style={{ width: '65%', height: '18px' }}
            />
            <div
              className="skeleton-box"
              style={{ width: '100%', height: '14px' }}
            />
            <div
              className="skeleton-box"
              style={{ width: '85%', height: '14px' }}
            />
            <div
              className="skeleton-box"
              style={{ width: '100%', height: '8px', marginTop: '4px' }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
