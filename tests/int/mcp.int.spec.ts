import config from '@/payload.config'
import { describe, expect, it } from 'vitest'

describe('MCP plugin', () => {
  it('registers the API keys collection and the /mcp endpoint', async () => {
    const payloadConfig = await config

    expect(payloadConfig.collections.map((c) => c.slug)).toContain('payload-mcp-api-keys')
    expect(payloadConfig.endpoints.some((e) => e.path === '/mcp')).toBe(true)
  })
})
