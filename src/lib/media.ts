/**
 * Which recorded clips exist in /public/media. A static site can't check for a file
 * without a failing request (a console error), so we list them here.
 *
 * When the team adds `public/media/signs/sign-<id>.mp4` (+ .jpg poster), add the id to
 * `recordedSignClips`. When they add `public/media/attempts/attempt-<id>.mp4` (a team
 * member practicing the sign), add it to `recordedAttemptClips`. Log both in
 * docs/ASSETS.md. Until then the players show the drawn hand placeholder.
 */
export const recordedSignClips: readonly string[] = [];
export const recordedAttemptClips: readonly string[] = [];

export function hasSignClip(id: string) {
  return recordedSignClips.includes(id);
}

export function attemptClip(id: string) {
  return recordedAttemptClips.includes(id) ? `/media/attempts/attempt-${id}.mp4` : null;
}
