/**
 * Circular portrait mask. Most source portraits are small circular crops with a
 * baked-in border, so every portrait is framed by the same clean circle and the
 * image is scaled just enough to push that border outside the mask.
 */
export function Portrait({ member, className = '', loading = 'lazy', fetchPriority, decorative = false, style }) {
  const { scale = 1, x = '50%', y = '50%' } = member.crop || {};
  return (
    <span className={'tm-portrait ' + className} style={style}>
      <img
        src={member.image}
        alt={decorative ? '' : member.imageAlt}
        width="160"
        height="160"
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        style={{ '--crop': scale, objectPosition: `${x} ${y}`, transformOrigin: `${x} ${y}` }}
      />
    </span>
  );
}
