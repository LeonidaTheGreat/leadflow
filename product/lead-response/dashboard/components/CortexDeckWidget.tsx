'use client'

import { useEffect } from 'react'

const DECK_WIDGET_SRC = 'https://stojanadmins-mac-mini.tail3ca16c.ts.net:8795/widget.js'

/**
 * Mounts the live Cortex Deck widget strictly on operator Tailnet / localhost origins
 * so public LeadFlow customer domains never load the private operator overlay.
 */
export function CortexDeckWidget({ project = 'leadflow' }: { project?: string }) {
  useEffect(() => {
    const host = window.location.hostname || ''
    const isOperatorOrigin =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.ts.net')
    if (!isOperatorOrigin) return
    if (document.querySelector('script[data-cortex-deck-widget="1"]')) return

    const script = document.createElement('script')
    script.src = DECK_WIDGET_SRC
    script.defer = true
    script.setAttribute('data-project', project)
    script.setAttribute('data-cortex-deck-widget', '1')
    document.head.appendChild(script)
  }, [project])

  return null
}
