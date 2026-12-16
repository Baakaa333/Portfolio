/**
 * Filters portfolio projects by technology badge or search keyword.
 */
export function filterShowcaseProjects(projects = [], { tech = '', query = '' } = {}) {
  const techNeedle = String(tech || '').trim().toLowerCase();
  const queryNeedle = String(query || '').trim().toLowerCase();

  return projects.filter((proj) => {
    if (techNeedle && techNeedle !== 'all') {
      const hasTech = (proj?.tech || []).some(
        (t) => String(t).trim().toLowerCase() === techNeedle
      );
      if (!hasTech) return false;
    }

    if (queryNeedle) {
      const hay = `${proj?.title || ''} ${proj?.subtitle || ''} ${proj?.description || ''}`.toLowerCase();
      if (!hay.includes(queryNeedle)) return false;
    }

    return true;
  });
}