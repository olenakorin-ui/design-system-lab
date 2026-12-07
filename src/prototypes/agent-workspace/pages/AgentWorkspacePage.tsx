import { AgentWorkspace } from '../components/AgentWorkspace'
import { type ScenarioId } from '../mocks/data'

export type AgentWorkspacePageProps = {
  scenario: ScenarioId
  onScenarioChange: (scenario: ScenarioId) => void
  onBack: () => void
}

export function AgentWorkspacePage({
  scenario,
  onScenarioChange,
  onBack,
}: AgentWorkspacePageProps) {
  return (
    <AgentWorkspace
      key={scenario}
      scenario={scenario}
      onScenarioChange={onScenarioChange}
      onBack={onBack}
    />
  )
}
