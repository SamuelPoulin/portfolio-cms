import * as migration_20261213_083530_baseline from './20261213_083530_baseline'
import * as migration_20261213_083532_add_mcp_api_keys from './20261213_083532_add_mcp_api_keys'

export const migrations = [
  {
    up: migration_20261213_083530_baseline.up,
    down: migration_20261213_083530_baseline.down,
    name: '20261213_083530_baseline',
  },
  {
    up: migration_20261213_083532_add_mcp_api_keys.up,
    down: migration_20261213_083532_add_mcp_api_keys.down,
    name: '20261213_083532_add_mcp_api_keys',
  },
]
