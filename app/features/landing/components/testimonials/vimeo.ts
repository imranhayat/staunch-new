/**
 * Turns a Vimeo link into the player URL used in the lightbox. Accepts the page link
 * (`vimeo.com/123456`), the unlisted link with its hash (`vimeo.com/123456/abcdef0123`) and a player link
 * (`player.vimeo.com/video/123456?h=abcdef0123`). Returns null for anything else.
 */
export function vimeoEmbedUrl(link: string): string | null {
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (url.hostname !== 'vimeo.com' && !url.hostname.endsWith('.vimeo.com')) return null;

  const [id, hash] = url.pathname.split('/').filter((part) => part !== '' && part !== 'video');
  if (!id || !/^\d+$/.test(id)) return null;

  const params = new URLSearchParams({ autoplay: '1', dnt: '1' });
  const privacyHash =
    url.searchParams.get('h') ?? (hash && /^[0-9a-f]+$/i.test(hash) ? hash : null);
  if (privacyHash) params.set('h', privacyHash);

  return `https://player.vimeo.com/video/${id}?${params.toString()}`;
}
