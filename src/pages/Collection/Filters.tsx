import { rooms } from '../../data/exhibitions';
import { inventions } from '../../data/inventions';
import { MAX_QUERY_LENGTH, SORT_LABELS, type Criteria } from '../../utils/search';

const years = [...new Set(inventions.map((item) => item.year))]
  .sort((a, b) => a - b)
  .map((year) => [String(year), String(year)] as const);

interface SelectProps {
  label: string;
  value: string;
  options: readonly (readonly [string, string])[];
  onChange: (value: string) => void;
}

function Select({ label, value, options, onChange }: SelectProps) {
  return (
    <label className="field">
      {label}
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
    </label>
  );
}

interface Props {
  criteria: Criteria;
  onChange: (changes: Partial<Criteria>) => void;
}

export function Filters({ criteria, onChange }: Props) {
  return (
    <div className="filters" role="search">
      <label className="field">
        Search
        <input
          type="search"
          value={criteria.query}
          maxLength={MAX_QUERY_LENGTH}
          autoComplete="off"
          placeholder="Name, inventor, year…"
          onChange={(event) => onChange({ query: event.target.value })}
        />
      </label>
      <Select label="Category" value={criteria.room} onChange={(room) => onChange({ room })}
        options={[['', 'All categories'], ...rooms.map((room) => [room.id, room.short] as const)]} />
      <Select label="Status" value={criteria.status} onChange={(status) => onChange({ status })}
        options={[['', 'All'], ['historical', 'Real'], ['fictional', 'Fictional']]} />
      <Select label="From year" value={criteria.from} onChange={(from) => onChange({ from })} options={[['', 'Any'], ...years]} />
      <Select label="To year" value={criteria.to} onChange={(to) => onChange({ to })} options={[['', 'Any'], ...years]} />
      <Select label="Sort by" value={criteria.sort} onChange={(sort) => onChange({ sort: sort as Criteria['sort'] })}
        options={Object.entries(SORT_LABELS)} />
    </div>
  );
}
