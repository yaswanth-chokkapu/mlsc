import { EventCategory } from '../../types/content';

export type EventFilterValue = 'All' | EventCategory;

interface EventFilterProps {
  selected: EventFilterValue;
  onChange: (value: EventFilterValue) => void;
  categories?: EventFilterValue[];
}

const defaultCategories: EventFilterValue[] = [
  'All',
  'Inauguration',
  'Workshops',
  'Hackathons',
  'Study Jams',
  'Talks',
];

export function EventFilter({
  selected,
  onChange,
  categories = defaultCategories,
}: EventFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter events by category"
      className="flex flex-wrap gap-1.5"
    >
      {categories.map((category) => {
        const isSelected = selected === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(category)}
            className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
              isSelected
                ? 'bg-navy text-white'
                : 'text-ink hover:bg-light-blue/60'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
