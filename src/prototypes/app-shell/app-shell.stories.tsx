import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { AppShell } from './AppShell'
import { APP_SHELL_DEFAULT_PATH } from './nav'

function ShellDemo({
  forceMobileChrome,
  defaultPath = APP_SHELL_DEFAULT_PATH,
}: {
  forceMobileChrome?: boolean
  defaultPath?: string
}) {
  const [pathname, setPathname] = useState(defaultPath)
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
  title: 'Prototype/App Shell',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Prototype app shell from the shadcn kit Master page — Sidebar (desktop) / Sheet (mobile), top bar, placeholder pages.',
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
  render: () => <ShellDemo />,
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
      <ShellDemo forceMobileChrome />
    </div>
  ),
}
