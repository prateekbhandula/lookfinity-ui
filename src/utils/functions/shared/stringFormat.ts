const toSlug = (text: string | undefined) => {
  if (!text) return ''
  return text.toLowerCase().replace(/[^A-Za-z0-9]/g, (str) => {
    if (str === ' ') return '-'
    return ''
  })
}

const parseUrlValue = (value: string | null) =>
  value && !Number.isNaN(value) ? parseInt(value, 10) : null

const trimStart = (
  value: string | number | bigint | readonly string[] | null | undefined,
) =>
  value &&
  typeof value === 'string' &&
  (value.charAt(0) === ' ' || value.charAt(value.length - 1) === ' ')
    ? value.trimStart()
    : value

export { toSlug, parseUrlValue, trimStart }
