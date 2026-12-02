export const config = {
  dataSource: process.env.NEXT_PUBLIC_DATA_SOURCE ?? 'mock',
  practiceCameraMode: (process.env.NEXT_PUBLIC_PRACTICE_CAMERA_MODE ?? 'video') as
    'webcam' | 'video',
  passThreshold: 80,
  demoSchoolCode: 'DEMO2026',
};
