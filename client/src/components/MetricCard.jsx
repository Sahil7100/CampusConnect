import GlassCard from './GlassCard';

const MetricCard = ({ title, value, icon, accentColor = 'var(--accent-primary)' }) => {
  const iconBg =
    accentColor === 'var(--accent-secondary)'
      ? 'var(--accent-secondary-soft-bg)'
      : accentColor === 'var(--color-success)'
      ? 'var(--color-success-bg)'
      : 'var(--accent-soft-bg)';

  return (
    <GlassCard
      hoverEffect
      style={{
        padding: '22px',
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        position: 'relative',
        borderTop: `3px solid ${accentColor}`,
      }}
    >
      {/* Visual Accent box under the icon */}
      <div
        style={{
          width: '54px',
          height: '54px',
          borderRadius: 'var(--radius-md)',
          background: iconBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: accentColor,
          fontSize: '1.7rem',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            fontSize: '0.8rem',
            color: 'var(--text-tertiary)',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.9px',
            marginBottom: '6px',
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontSize: '1.9rem',
            fontWeight: '800',
            color: 'var(--text-primary)',
            lineHeight: '1',
          }}
        >
          {value}
        </span>
      </div>
    </GlassCard>
  );
};

export default MetricCard;
