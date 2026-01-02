import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

const diamondCuts: FilterOption[] = [
  { id: 'baguette', label: 'Baguette', count: 8 },
  { id: 'cushion', label: 'Cushion', count: 12 },
  { id: 'emerald', label: 'Emerald', count: 15 },
  { id: 'marquise', label: 'Marquise', count: 6 },
  { id: 'oval', label: 'Oval', count: 18 },
  { id: 'pear', label: 'Pear', count: 9 },
  { id: 'princess', label: 'Princess', count: 22 },
  { id: 'round', label: 'Round', count: 34 },
];

const materials: FilterOption[] = [
  { id: 'white-gold', label: '18ct White Gold', count: 28 },
  { id: 'yellow-gold', label: '18ct Yellow Gold', count: 24 },
  { id: 'rose-gold', label: '18ct Rose Gold', count: 16 },
  { id: 'platinum', label: 'Platinum', count: 20 },
];

interface FilterSectionProps {
  title: string;
  options: FilterOption[];
  selectedFilters: string[];
  onFilterChange: (id: string) => void;
  defaultOpen?: boolean;
}

const FilterSection = ({
  title,
  options,
  selectedFilters,
  onFilterChange,
  defaultOpen = true,
}: FilterSectionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full mb-4 group"
      >
        <h3 className="font-sans text-xs font-medium tracking-luxury uppercase text-foreground">
          {title}
        </h3>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`space-y-3 overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {options.map((option) => (
          <label
            key={option.id}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative">
              <input
                type="checkbox"
                checked={selectedFilters.includes(option.id)}
                onChange={() => onFilterChange(option.id)}
                className="peer sr-only"
              />
              <div className="w-4 h-4 border border-border rounded-sm peer-checked:bg-gold peer-checked:border-gold transition-all duration-200" />
              <svg
                className="absolute top-0.5 left-0.5 w-3 h-3 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity duration-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="font-sans text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
              {option.label}
            </span>
            {option.count && (
              <span className="font-sans text-xs text-muted-foreground/60 ml-auto">
                ({option.count})
              </span>
            )}
          </label>
        ))}
      </div>
    </div>
  );
};

interface FilterSidebarProps {
  selectedFilters: string[];
  onFilterChange: (id: string) => void;
}

const FilterSidebar = ({ selectedFilters, onFilterChange }: FilterSidebarProps) => {
  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="sticky top-32 bg-background">
        <div className="mb-8">
          <h2 className="font-serif text-xl font-medium text-foreground mb-2">
            Refine By
          </h2>
          <div className="w-8 h-px bg-gold" />
        </div>

        <FilterSection
          title="Diamond Cut"
          options={diamondCuts}
          selectedFilters={selectedFilters}
          onFilterChange={onFilterChange}
        />

        <FilterSection
          title="Material"
          options={materials}
          selectedFilters={selectedFilters}
          onFilterChange={onFilterChange}
          defaultOpen={false}
        />

        {selectedFilters.length > 0 && (
          <button
            onClick={() => selectedFilters.forEach(onFilterChange)}
            className="mt-6 text-xs font-sans font-medium tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 underline underline-offset-4"
          >
            Clear All Filters
          </button>
        )}
      </div>
    </aside>
  );
};

export default FilterSidebar;
