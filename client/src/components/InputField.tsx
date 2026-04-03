import { Input } from "@/components/ui/input";

type Props = {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  min?: number;
  max?: number;
  step?: number;
};

export const InputField = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className,
  ...props
}: Props) => {
  return (
    <div className={`space-y-1 ${className}`}>
      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <Input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        {...props}
      />
    </div>
  );
};