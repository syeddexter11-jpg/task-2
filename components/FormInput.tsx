"use client";

type Props = {
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
};

export default function FormInput({
  label,
  type = "text",
  value,
  onChange,
  error,
}: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      {/* Label */}
      <label className="text-sm font-medium text-gray-700">{label}</label>

      {/* Input */}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-3 rounded-xl border bg-white
          focus:outline-none focus:ring-2 transition-all duration-200 text-sm
          ${
            error
              ? "border-red-400 focus:ring-red-500"
              : "border-gray-200 focus:ring-indigo-500"
          }`}
      />

      {/* Error */}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
