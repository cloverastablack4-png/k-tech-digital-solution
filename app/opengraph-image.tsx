import { ImageResponse } from 'next/og';

export const alt = 'K-Tech Digital Solution: AI, software and training in Lahore';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: 'linear-gradient(135deg,#061F4D,#0869D8)', color: '#fff' }}>
        <div style={{ display: 'flex', fontSize: 30, letterSpacing: 4, color: '#00C8F0', fontWeight: 700 }}>K-TECH DIGITAL SOLUTION</div>
        <div style={{ display: 'flex', fontSize: 76, fontWeight: 800, lineHeight: 1.1, marginTop: 24 }}>AI automation, software &amp; skills training</div>
        <div style={{ display: 'flex', fontSize: 34, marginTop: 28, color: '#cfe0ff' }}>Lahore, Pakistan · ktechdigitalsolution.com</div>
      </div>
    ),
    size,
  );
}
