export function clean(value: unknown, max = 240) {
  return String(value ?? '').replace(/[<>{}`$\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, max)
}

export function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  })
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function isPhone(value: string) {
  return /^[+()\-\s\d]{7,24}$/.test(value)
}
