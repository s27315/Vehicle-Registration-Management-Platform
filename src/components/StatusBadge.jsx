const colorMap = {
  ACTIVE: 'badge-green',
  NEW: 'badge-blue',
  PENDING: 'badge-yellow',
  EXPIRED: 'badge-red',
  SUSPENDED: 'badge-red',
  USED: 'badge-gray',
  REBUILT: 'badge-yellow',
}

export default function StatusBadge({ value }) {
  const cls = colorMap[value?.toUpperCase()] || 'badge-gray'
  return <span className={`badge ${cls}`}>{value || 'Unknown'}</span>
}
