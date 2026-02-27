interface SelectOption {
  value: string;
  label: string;
}

interface AppSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  compact?: boolean;
}

const AppSelect = ({ value, onChange, options, compact = false }: AppSelectProps) => {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={`w-full rounded-xl border border-slate-200 bg-white text-slate-700 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 ${
        compact ? 'h-9 px-2 text-xs' : 'h-10 px-3 text-sm'
      }`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default AppSelect;
