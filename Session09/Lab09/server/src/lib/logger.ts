type LogEntry = Record<string, unknown>

function write(stream: 'log' | 'error', entry: LogEntry): void {
  if (process.env.NODE_ENV === 'test') return
  console[stream](JSON.stringify(entry))
}

export function logRequest(entry: LogEntry): void {
  write('log', { level: 30, ...entry })
}

export function logError(entry: LogEntry): void {
  write('error', { level: 50, ...entry })
}
