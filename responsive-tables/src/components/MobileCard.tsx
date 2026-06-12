interface Props {
  row: Record<string, any>;
}

export default function MobileCard({
  row,
}: Props) {
  return (
    <div
      className="
        bg-white
        rounded-lg
        shadow
        border
        p-4
      "
    >
      {Object.entries(row).map(
        ([key, value]) => {
          // Skip empty fields
          if (value === "" || value == null) {
            return null;
          }

          return (
            <div
              key={key}
              className="mb-2"
            >
              {key.startsWith("__EMPTY") ? null : (
                <span className="font-bold">
                  {key}:
                </span>
              )}{" "}
              {key === "DISPLAY" ? (
                <span className="font-led-digit inline-block text-black text-sm tracking-[0.25em]">
                  {String(value)}
                </span>
              ) : (
                String(value)
              )}
            </div>
          );
        }
      )}
    </div>
  );
}
