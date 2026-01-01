'use client';

import Button from './Button';

interface PlayerSelectorProps {
  playerNames: string[];
  onSelect: (playerIndex: number) => void;
  excludeIndices?: number[];
  selectedIndex?: number | null;
  title?: string;
}

export function PlayerSelector({
  playerNames,
  onSelect,
  excludeIndices = [],
  selectedIndex = null,
  title,
}: PlayerSelectorProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      {title && (
        <h3 className="text-2xl font-heading font-black text-center mb-6 text-comic-black">
          {title}
        </h3>
      )}
      <div className="grid grid-cols-2 gap-4">
        {playerNames.map((name, index) => {
          const isExcluded = excludeIndices.includes(index);
          const isSelected = selectedIndex === index;

          if (isExcluded) return null;

          return (
            <Button
              key={`player-${index}-${name}`}
              variant={isSelected ? 'blue' : 'outline'}
              size="lg"
              onClick={() => onSelect(index)}
              className={`
                min-h-[64px]
                ${isSelected ? 'ring-4 ring-comic-yellow' : ''}
              `}
            >
              {name}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

export default PlayerSelector;
