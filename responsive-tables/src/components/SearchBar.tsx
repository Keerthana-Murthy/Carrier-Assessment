interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  value,
  onChange,
}: Props) {
  return (
    <input
      type="text"
      value={value}
      placeholder="Search code..."
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="
        border
        rounded-lg
        px-4
        py-2
        w-full
        md:w-80
      "
    />
  );
}