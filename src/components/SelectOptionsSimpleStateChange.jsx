import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export function SelectOptionsSimpleStateChange({
  value,
  defaults = null,
  setState,
}) {

  
  return (
    <NativeSelect
      defaultValue={defaults}
      onChange={(event) => setState(event.target.value)}
    >
      {value?.map((el, i) => (
        <NativeSelectOption key={i} value={el.value}>
          {el.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}
