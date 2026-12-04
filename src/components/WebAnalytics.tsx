"use client"

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next"

function beforeSend(event: BeforeSendEvent) {
  const url = new URL(event.url)
  const [, , section, page] = url.pathname.split("/")

  // These pages carry an unsubscribe token, a Picker code, or a payment ID.
  if (section === "unsubscribe" || section === "sheets" || (section === "dashboard" && page === "payment")) {
    return null
  }

  url.search = ""
  url.hash = ""
  return { ...event, url: url.href }
}

export function WebAnalytics() {
  return <Analytics beforeSend={beforeSend} />
}
