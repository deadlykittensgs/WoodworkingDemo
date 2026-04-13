// Shared icon set — all 24x24 viewBox, stroke-based
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function IconSaw(props) {
  return <svg viewBox="0 0 24 24" {...base} {...props}><path d="M3 12h18"/><path d="M3 6l4 6-4 6"/><path d="M21 6l-4 6 4 6"/></svg>
}
export function IconRuler(props) {
  return <svg viewBox="0 0 24 24" {...base} {...props}><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/><path d="M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
}
export function IconTree(props) {
  return <svg viewBox="0 0 24 24" {...base} {...props}><path d="M12 2L4 14h4v6h8v-6h4L12 2z"/></svg>
}
export function IconHammer(props) {
  return <svg viewBox="0 0 24 24" {...base} {...props}><path d="M15 12l-8.5 8.5a2.12 2.12 0 0 1-3-3L12 9"/><path d="M17.64 15L22 10.64"/><path d="M20.91 11.7a5.5 5.5 0 0 0-7.78-7.78l3.5 3.5-2.5 2.5-3.5-3.5a5.5 5.5 0 0 0 7.78 7.78z"/></svg>
}
export function IconHeart(props) {
  return <svg viewBox="0 0 24 24" {...base} {...props}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
}
export function IconGlobe(props) {
  return <svg viewBox="0 0 24 24" {...base} {...props}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
}
export function IconBox(props) {
  return <svg viewBox="0 0 24 24" {...base} {...props}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
}
export function IconStar(props) {
  return <svg viewBox="0 0 24 24" {...base} {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
}
