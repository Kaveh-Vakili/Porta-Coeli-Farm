import type { NextConfig } from 'next'
import path from 'path'

const config: NextConfig = {
  output: 'export',
  outputFileTracingRoot: path.join(__dirname),
  images: {
    unoptimized: true,
  },
}

export default config