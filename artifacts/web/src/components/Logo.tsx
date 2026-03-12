export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center',
      border: `2px solid ${dark ? 'rgba(255,255,255,0.15)' : '#0f2044'}`,
      padding: '10px 18px 10px 14px', gap: '14px', background: dark ? 'transparent' : '#fff'
    }}>
      <span style={{
        fontFamily: "'Playfair Display', serif", fontSize: '26px', fontWeight: 700,
        color: dark ? '#fff' : '#0f2044', lineHeight: 1
      }}>Seattle</span>
      <div style={{ width: 1, height: 36, background: dark ? 'rgba(255,255,255,0.2)' : '#c8d4e8' }} />
      <div style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '9.5px', fontWeight: 700,
        letterSpacing: '0.22em', textTransform: 'uppercase',
        color: dark ? '#fff' : '#0f2044', lineHeight: 1.5
      }}>Mobility<br/>Solutions</div>
    </div>
  );
}
