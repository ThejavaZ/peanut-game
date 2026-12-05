import { useEffect } from 'react'
import { HamsterRoom } from '../../components/room/HamsterRoom'
import type { MinigameDefinition } from '../../game/data/minigames'
import type { AccessoryId, MinigameReward, SkinId } from '../../types/game'
import { startNapMusic } from '../../services/AudioService'
import { Button } from '../../components/ui/Button'

interface NapTimeProps {
  game: MinigameDefinition
  skinId: SkinId
  hamsterName: string
  accessoryId: AccessoryId
  onComplete: (reward: MinigameReward) => void
}

/**
 * The one screen where sleeping is not implied but shown: the pose comes from
 * the state sprites, and the player's own skin is respected — a crab naps too.
 */
export function NapTime({
  game,
  skinId,
  hamsterName,
  accessoryId,
  onComplete,
}: NapTimeProps) {
  useEffect(() => startNapMusic(), [])

  return (
    <div className="flex flex-col items-center gap-4">
      <HamsterRoom
        hamsterName={hamsterName}
        skinId={skinId}
        accessoryId={accessoryId}
        state="sleep"
        sleeping
      />

      <Button onClick={() => onComplete(game.reward)}>{game.actionLabel}</Button>
    </div>
  )
}
