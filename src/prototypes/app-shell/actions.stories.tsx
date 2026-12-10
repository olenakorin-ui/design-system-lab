import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { AppShell } from './AppShell'
import { APP_SHELL_DEFAULT_PATH } from './nav'

function ActionsDemo({ forceMobileChrome }: { forceMobileChrome?: boolean }) {
  const [pathname, setPathname] = useState(APP_SHELL_DEFAULT_PATH)
  return (
    <div className="h-[100dvh] min-h-[640px] w-full overflow-hidden border border-border bg-background">
      <AppShell
        pathname={pathname}
        onNavigate={setPathname}
        forceMobileChrome={forceMobileChrome}
      />
    </div>
  )
}

const meta = {
  title: 'Prototype/Actions',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Actions list inside the prototype app shell — filters, Hide completed, sort field menu, Columns/Board/Calendar view switch, TanStack table (focus-state menus from kit).',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Desktop: Story = {
  name: 'Desktop',
  parameters: {
    viewport: { defaultViewport: 'responsive' },
  },
  render: () => <ActionsDemo />,
}

export const Mobile: Story = {
  name: 'Mobile',
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  render: () => (
    <div className="mx-auto w-[360px] max-w-full">
      <ActionsDemo forceMobileChrome />
    </div>
  ),
}
