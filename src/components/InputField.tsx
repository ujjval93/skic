import { FieldError, FieldValues, Path, UseFormRegister } from "react-hook-form";

type InputFieldProps<T extends FieldValues> = {
  label: string;
  type?: string;
  register: UseFormRegister<T>;
  name: Path<T>;
  defaultValue?: string | number | null;
  error?: FieldError;
  hidden?: boolean;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
};

const InputField = <T extends FieldValues,>({
  label,
  type = "text",
  register,
  name,
  defaultValue,
  error,
  hidden,
  inputProps,
}: InputFieldProps<T>) => {
  return (
    <div
      className={
        hidden
          ? "hidden"
          : "flex w-full min-w-0 flex-col gap-2"
      }
    >
      <label className="text-[13px] font-medium text-[#57534E]">
        {label}
      </label>

      <input
        type={type}
        {...register(name)}
        {...inputProps}
        defaultValue={defaultValue ?? ""}
        className="
          h-10
          w-full
          min-w-0
          rounded-md
          border
          border-[#E7E5E4]
          bg-white
          px-3
          text-sm
          text-[#1C1917]
          outline-none
          transition-colors
          duration-200
          placeholder:text-[#78716C]
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-100
        "
      />

      {error?.message && (
        <p className="text-[13px] text-red-700">
          {error.message.toString()}
        </p>
      )}
    </div>
  );
};

export default InputField;