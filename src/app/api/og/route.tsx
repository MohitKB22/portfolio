import { ImageResponse } from 'next/og';
import { portfolio } from '@/data';

export const runtime = 'edge';

const SIZE = { width: 1200, height: 630 } as const;

/** Dynamic OpenGraph image. `?title=` and `?subtitle=` override the defaults. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get('title') ?? portfolio.profile.title).slice(0, 110);
  const subtitle = (searchParams.get('subtitle') ?? portfolio.profile.headline).slice(0, 160);

  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#080b14',
        padding: '72px',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(760px 460px at 0% 0%, rgba(139,92,246,0.24), transparent 70%), radial-gradient(520px 360px at 100% 0%, rgba(34,211,238,0.10), transparent 70%)',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative' }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 14,
            border: '1px solid rgba(139,92,246,0.55)',
            background: 'rgba(139,92,246,0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#f8fafc',
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          {portfolio.profile.initials}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ color: '#f8fafc', fontSize: 28, fontWeight: 600 }}>
            {portfolio.profile.name}
          </span>
          <span style={{ color: '#a78bfa', fontSize: 21 }}>{portfolio.profile.title}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <span
          style={{
            color: '#f8fafc',
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.08,
            maxWidth: 1000,
            letterSpacing: -1.5,
          }}
        >
          {title}
        </span>
        <span
          style={{ color: '#94a3b8', fontSize: 27, marginTop: 24, maxWidth: 940, lineHeight: 1.4 }}
        >
          {subtitle}
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          borderTop: '1px solid #253047',
          paddingTop: 28,
        }}
      >
        <span style={{ color: '#94a3b8', fontSize: 21 }}>{portfolio.profile.location}</span>
        <span style={{ color: '#22d3ee', fontSize: 21 }}>github.com/MohitKB22</span>
      </div>
    </div>,
    SIZE,
  );
}
