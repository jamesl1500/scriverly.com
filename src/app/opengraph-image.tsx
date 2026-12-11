import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE_TITLE } from '@/config/site';

export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const lockup = await readFile(path.join(process.cwd(), 'public/brand/lockup.png'));
  const lockupSrc = `data:image/png;base64,${lockup.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F9F7F4',
          fontFamily: 'sans-serif',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={lockupSrc} width={714} height={200} alt="" />
        <div
          style={{
            display: 'flex',
            marginTop: 28,
            fontSize: 32,
            color: '#6B5F55',
            maxWidth: 860,
            textAlign: 'center',
          }}
        >
          AI-powered academic writing assistant
        </div>
      </div>
    ),
    { ...size }
  );
}
