'use client'

import posthog from 'posthog-js'
import { PostHogProvider as PostHogProviderLib } from 'posthog-js/react'
import { ReactNode, useEffect } from 'react'

export function PostHogProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY
    const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST

    if (apiKey && apiHost) {
      posthog.init(apiKey, {
        api_host: apiHost,
        loaded: (ph) => {
          if (process.env.NODE_ENV === 'development') ph.debug()
        },
      })
    }
  }, [])

  return <PostHogProviderLib client={posthog}>{children}</PostHogProviderLib>
}
