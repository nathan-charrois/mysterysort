import { type DragEvent, useMemo, useState } from 'react'
import {
  ArrowDown01Icon,
  ArrowUp01Icon,
  DragDropVerticalIcon,
  LockIcon,
  PinIcon,
  PinOffIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ActionIcon,
  Badge,
  Box,
  Divider,
  Group,
  type MantineTheme,
  Paper,
  Stack,
  Text,
  ThemeIcon,
  Tooltip,
} from '@mantine/core'

import {
  type FeedbackKind,
  type ItemFeedback,
  type MoveDirection,
  type PuzzleItem,
} from '~/components/Game/context/GameContext'
import {
  DISPLAY_POSITION_OFFSET,
  ICON_SIZE,
  ICON_STROKE_WIDTH,
  NEXT_INDEX_OFFSET,
  SORT_FIRST_INDEX,
  SORT_TILE_FEEDBACK_INSET_SHADOW_WIDTH,
  SORT_TILE_GRID_COLUMNS,
  SORT_TILE_GRIP_SIZE,
  SORT_TILE_MIN_HEIGHT,
  SORT_TILE_RANK_SIZE,
  SORT_TILE_TRANSITION_DURATION_MS,
} from '~/constants'

type SortProps = {
  items: PuzzleItem[]
  visibleFeedback: Record<string, ItemFeedback>
  visiblePairAfterItemIds: Set<string>
  lockedItemIds: Set<string>
  pinnedItemIds: Set<string>
  isDisabled: boolean
  showAnswerDetails?: boolean
  onReorderItem: (fromIndex: number, toIndex: number) => void
  onMoveItem: (fromIndex: number, direction: MoveDirection) => void
  onTogglePinnedItem: (itemId: string) => void
}

type SortTileProps = {
  item: PuzzleItem
  index: number
  totalItems: number
  feedbackKind?: FeedbackKind
  pairAfter: boolean
  isLocked: boolean
  isPinned: boolean
  isDisabled: boolean
  showAnswerDetails: boolean
  onDragStart: (index: number) => void
  onDragOver: (event: DragEvent<HTMLDivElement>) => void
  onDrop: (index: number) => void
  onMove: (index: number, direction: MoveDirection) => void
  onTogglePin: (itemId: string) => void
}

export function Sort({
  items,
  visibleFeedback,
  visiblePairAfterItemIds,
  lockedItemIds,
  pinnedItemIds,
  isDisabled,
  showAnswerDetails = false,
  onReorderItem,
  onMoveItem,
  onTogglePinnedItem,
}: SortProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)

  function handleDrop(targetIndex: number) {
    if (draggedIndex === null) {
      return
    }

    onReorderItem(draggedIndex, targetIndex)
    setDraggedIndex(null)
  }

  return (
    <Stack gap="xs">
      {items.map((item, index) => (
        <SortTile
          key={item.id}
          item={item}
          index={index}
          totalItems={items.length}
          feedbackKind={visibleFeedback[item.id]?.kind}
          pairAfter={visiblePairAfterItemIds.has(item.id)}
          isLocked={lockedItemIds.has(item.id)}
          isPinned={pinnedItemIds.has(item.id)}
          isDisabled={isDisabled}
          showAnswerDetails={showAnswerDetails}
          onDragStart={setDraggedIndex}
          onDragOver={event => event.preventDefault()}
          onDrop={handleDrop}
          onMove={onMoveItem}
          onTogglePin={onTogglePinnedItem}
        />
      ))}
    </Stack>
  )
}

function SortTile({
  item,
  index,
  totalItems,
  feedbackKind,
  pairAfter,
  isLocked,
  isPinned,
  isDisabled,
  showAnswerDetails,
  onDragStart,
  onDragOver,
  onDrop,
  onMove,
  onTogglePin,
}: SortTileProps) {
  const isFixed = isLocked || isPinned
  const canMoveUp = !isDisabled && !isFixed && index > SORT_FIRST_INDEX
  const canMoveDown = !isDisabled && !isFixed && index < totalItems - NEXT_INDEX_OFFSET

  const content = useMemo(() => {
    if (showAnswerDetails) {
      return (
        <Text style={{ overflowWrap: 'anywhere' }}>
          <Text span fw={650}>{item.label}</Text>
          {' '}
          <Text span size="sm" c="dimmed">
            {item.valueLabel}
            {' - '}
            {item.note}
          </Text>
        </Text>
      )
    }
    else {
      return (
        <>
          <Text fw={650} style={{ overflowWrap: 'anywhere' }}>{item.label}</Text>
          <Text size="xs" c="dimmed">{getTileStatusText(feedbackKind, isLocked, isPinned)}</Text>
        </>
      )
    }
  }, [showAnswerDetails, item, feedbackKind, isLocked, isPinned])

  return (
    <Box>
      <Paper
        draggable={!showAnswerDetails && !isDisabled && !isFixed}
        onDragStart={() => onDragStart(index)}
        onDragOver={onDragOver}
        onDrop={() => onDrop(index)}
        p="sm"
        shadow="xs"
        style={theme => getTileStyle(theme, feedbackKind, isFixed, isDisabled || showAnswerDetails)}
      >
        <Box
          style={{
            alignItems: 'center',
            display: 'grid',
            gap: 'var(--mantine-spacing-xs)',
            gridTemplateColumns: showAnswerDetails ? 'max-content minmax(0, 1fr)' : SORT_TILE_GRID_COLUMNS,
            minHeight: SORT_TILE_MIN_HEIGHT,
          }}
        >
          <ThemeIcon radius="xl" size={SORT_TILE_RANK_SIZE} variant="light" color="mystery">
            <Text size="xs" fw={700}>{index + DISPLAY_POSITION_OFFSET}</Text>
          </ThemeIcon>
          {!showAnswerDetails && (
            <ThemeIcon
              radius="sm"
              size={SORT_TILE_GRIP_SIZE}
              variant="light"
              color={getGripColor(isLocked, isPinned)}
            >
              <HugeiconsIcon icon={isLocked ? LockIcon : DragDropVerticalIcon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />
            </ThemeIcon>
          )}
          <Box miw={0}>
            {content}
          </Box>
          {!showAnswerDetails && (
            <Group gap={4} wrap="nowrap" justify="flex-end">
              <Tooltip label={isPinned ? 'Unpin item' : 'Pin item'}>
                <ActionIcon
                  variant={isPinned ? 'filled' : 'subtle'}
                  color={isPinned ? 'close' : 'far'}
                  aria-label={isPinned ? `Unpin ${item.label}` : `Pin ${item.label}`}
                  disabled={isDisabled || isLocked}
                  onClick={() => onTogglePin(item.id)}
                >
                  <HugeiconsIcon icon={isPinned ? PinOffIcon : PinIcon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />
                </ActionIcon>
              </Tooltip>
              <Tooltip label="Move up">
                <ActionIcon
                  variant="subtle"
                  color="mystery"
                  aria-label={`Move ${item.label} up`}
                  disabled={!canMoveUp}
                  onClick={() => onMove(index, -1)}
                >
                  <HugeiconsIcon icon={ArrowUp01Icon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />
                </ActionIcon>
              </Tooltip>
              <Tooltip label="Move down">
                <ActionIcon
                  variant="subtle"
                  color="mystery"
                  aria-label={`Move ${item.label} down`}
                  disabled={!canMoveDown}
                  onClick={() => onMove(index, 1)}
                >
                  <HugeiconsIcon icon={ArrowDown01Icon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />
                </ActionIcon>
              </Tooltip>
            </Group>
          )}
        </Box>
      </Paper>
      {pairAfter
        && (
          <Divider
            my="xs"
            color="close.4"
            label={<Badge size="xs" color="close" variant="light">paired</Badge>}
            labelPosition="center"
          />
        )}
    </Box>
  )
}

function getTileStyle(theme: MantineTheme, feedbackKind: FeedbackKind | undefined, isFixed: boolean, isDisabled: boolean) {
  const feedbackStyles = feedbackKind ? getFeedbackStyle(theme, feedbackKind) : {}

  return {
    ...feedbackStyles,
    border: `1px solid ${getTileBorderColor(theme, feedbackKind)}`,
    color: theme.other.text as string,
    cursor: isDisabled || isFixed ? 'default' : 'grab',
    transition: `background-color ${SORT_TILE_TRANSITION_DURATION_MS}ms ease, border-color ${SORT_TILE_TRANSITION_DURATION_MS}ms ease, box-shadow ${SORT_TILE_TRANSITION_DURATION_MS}ms ease`,
  }
}

function getFeedbackStyle(theme: MantineTheme, feedbackKind: FeedbackKind) {
  const color = theme.colors[feedbackKind]

  return {
    backgroundColor: color[0],
    boxShadow: `inset ${SORT_TILE_FEEDBACK_INSET_SHADOW_WIDTH}px 0 0 ${color[6]}`,
  }
}

function getTileBorderColor(theme: MantineTheme, feedbackKind: FeedbackKind | undefined) {
  if (!feedbackKind) {
    return theme.other.border as string
  }

  return theme.colors[feedbackKind][4]
}

function getGripColor(isLocked: boolean, isPinned: boolean) {
  if (isLocked) {
    return 'exact'
  }

  if (isPinned) {
    return 'close'
  }

  return 'far'
}

function getTileStatusText(feedbackKind: FeedbackKind | undefined, isLocked: boolean, isPinned: boolean) {
  if (isLocked) {
    return 'Exact'
  }

  if (feedbackKind) {
    return feedbackKind[0].toUpperCase() + feedbackKind.slice(1)
  }

  if (isPinned) {
    return 'Pinned'
  }

  return 'Unmarked'
}
