import { Queue, ConnectionOptions } from 'bullmq'

export const CLONE_QUEUE_NAME = 'clone-kit'

let _queue: Queue | null = null
let _connection: ConnectionOptions | null = null

export function getRedisConnection(): ConnectionOptions {
  if (_connection) return _connection

  const redisUrlStr = process.env.REDIS_URL
  if (!redisUrlStr) {
    throw new Error('REDIS_URL environment variable is not set')
  }

  const redisUrl = new URL(redisUrlStr)
  _connection = {
    host: redisUrl.hostname,
    port: Number(redisUrl.port) || 6379,
    password: redisUrl.password || undefined,
    tls: redisUrl.protocol === 'rediss:' ? {} : undefined,
    maxRetriesPerRequest: null,
  }

  return _connection
}

export function getCloneQueue() {
  if (_queue) return _queue

  const connection = getRedisConnection()

  _queue = new Queue(CLONE_QUEUE_NAME, {
    connection,
    defaultJobOptions: {
      attempts: 2,
      backoff: {
        type: 'exponential',
        delay: 5000,
      },
      removeOnComplete: { count: 50 },
      removeOnFail: { count: 50 },
    },
  })

  return _queue
}

export interface CloneJobPayload {
  jobId: string
  sourceUrl: string
  kitName?: string
  screenshotPaths?: string[]
}
