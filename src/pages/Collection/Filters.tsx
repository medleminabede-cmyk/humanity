import { useLocale } from '../../hooks/useLocale';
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
  const { t } = useLocale();
  return (
    <div className="filters" role="search">
      <label className="field">
        {t('filters.search')}
        <input
          type="search"
          value={criteria.query}
          maxLength={MAX_QUERY_LENGTH}
          autoComplete="off"
          placeholder={t('filters.searchPlaceholder')}
          onChange={(event) => onChange({ query: event.target.value })}
        />
      </label>
      <Select label={t('filters.category')} value={criteria.room} onChange={(room) => onChange({ room })}
        options={[['', t('filters.allCategories')], ...rooms.map((room) => [room.id, room.short] as const)]} />
      <Select label={t('filters.status')} value={criteria.status} onChange={(status) => onChange({ status })}
        options={[['', t('filters.all')], ['historical', t('filters.real')], ['fictional', t('filters.fictional')]]} />
      <Select label={t('filters.fromYear')} value={criteria.from} onChange={(from) => onChange({ from })} options={[['', t('filters.any')], ...years]} />
      <Select label={t('filters.toYear')} value={criteria.to} onChange={(to) => onChange({ to })} options={[['', t('filters.any')], ...years]} />
      <Select label={t('filters.sortBy')} value={criteria.sort} onChange={(sort) => onChange({ sort: sort as Criteria['sort'] })}
        options={Object.keys(SORT_LABELS).map((key) => [key, t(`sort.${key}`)] as const)} />
    </div>
  );
}
