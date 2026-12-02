type Props = React.ComponentProps<"textarea"> & {
  legend?: string;
};

export function Textarea({ legend, ...rest }: Props) {
  return (
    <fieldset className="flex flex-col w-full text-gray-200 focus-within:text-blue-base">
      {legend && (
        <legend className="uppercase text-inherit text-xxs">
          {legend}
        </legend>
      )}

      <textarea
        className="w-full h-42 border-b border-b-gray-500 text-gray-400 text-base mb-2.5
        bg-transparent outline-none focus:border-b-2 focus:border-blue-base placeholder-gray-400 resize-none"
        {...rest}
      />
    </fieldset>
  );
}
