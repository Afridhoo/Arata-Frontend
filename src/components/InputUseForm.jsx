import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Field, FieldLabel } from "./ui/field";

export default function InputUseForm({
  label,
  Icon,
  placeholder,
  type,
  className,
  disabled,
  classNameIpt,
  noActivefooterLabel,
  defaults = null,
  ...props
}) {
  return (
    <Field className={`${className ? className : "md:max-w-sm"}`}>
      <FieldLabel htmlFor="inline-start-input">{label}</FieldLabel>

      <InputGroup          className={classNameIpt}>
        <InputGroupInput
          disabled={disabled}
 
          placeholder={placeholder}
          defaultValue={defaults}
          type={type}
          accept={type === "file" && "image/*"}
          {...props}
        />
        <InputGroupAddon>
          <Icon />
        </InputGroupAddon>
        {!noActivefooterLabel && (
          <InputGroupAddon className={"hidden md:block"} align="inline-end">
            {label}
          </InputGroupAddon>
        )}
      </InputGroup>
    </Field>
  );
}
