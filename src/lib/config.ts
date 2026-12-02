export const config = {
  /** Absolute site URL for social previews. Set NEXT_PUBLIC_SITE_URL on Vercel. */
  /** Public GitHub repo (footer link). Hidden until NEXT_PUBLIC_REPO_URL is set. */
  repoUrl: process.env.NEXT_PUBLIC_REPO_URL || '',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  dataSource: process.env.NEXT_PUBLIC_DATA_SOURCE ?? 'mock',
  practiceCameraMode: (process.env.NEXT_PUBLIC_PRACTICE_CAMERA_MODE ?? 'video') as
    'webcam' | 'video',
  passThreshold: 80,
  demoSchoolCode: 'DEMO2026',
};
