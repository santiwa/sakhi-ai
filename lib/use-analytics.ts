'use client'

import { usePostHog } from 'posthog-js/react'

export function useAnalytics() {
  const posthog = usePostHog()

  return {
    /**
     * Track a custom event
     * @param eventName - Name of the event
     * @param properties - Event properties
     */
    trackEvent: (eventName: string, properties?: Record<string, any>) => {
      if (posthog) {
        posthog.capture(eventName, properties)
      }
    },

    /**
     * Identify the current user
     * @param userId - User ID
     * @param properties - User properties
     */
    identifyUser: (userId: string, properties?: Record<string, any>) => {
      if (posthog) {
        posthog.identify(userId, properties)
      }
    },

    /**
     * Track page view
     * @param pageName - Name of the page
     */
    trackPageView: (pageName: string) => {
      if (posthog) {
        posthog.capture('$pageview', { page: pageName })
      }
    },

    /**
     * Reset user identification (for logout)
     */
    reset: () => {
      if (posthog) {
        posthog.reset()
      }
    },

    /**
     * Get PostHog instance (for advanced usage)
     */
    getPostHog: () => posthog,
  }
}
