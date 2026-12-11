// Any setup scripts you might need go here

// Load .env files
import 'dotenv/config'

import { assertLocalDatabase } from './tests/helpers/localDbOnly'

assertLocalDatabase()
