/**
 * Builds consistent document titles and meta descriptions from canonical PROFILE.meta.
 */
export function buildPortfolioPageMeta(meta = {}, activeSkin = 'clean') {
  const name = meta.name || 'Prajwal Chaudhary';
  const title = meta.title || 'Flutter Developer & Ethical Hacker';
  const skinSuffix = activeSkin === 'hacker' ? 'Terminal OS' : 'Portfolio';

  return {
    documentTitle: `${name} — ${title} | ${skinSuffix}`,
    description:
      meta.tagline ||
      'Cross-platform Flutter engineer and network security researcher.',
  };
}