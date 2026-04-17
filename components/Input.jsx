export const Input = ({
  icon,
  name = "",
  value,
  onChange,
  onBlur,
  placeholder = "",
  type = "text",
  formik,
  readOnly = false,
  minDate,
  boxBgPadding = "border border-gray-300 bg-white px-4",
  textPaddingStyle = "text-xs lg:text-sm py-2 sm:py-3 ",
  marginBottom = "mb-5",
  rounded = "rounded-full",
  errorMessage = "text-red-500 text-[11px] mt-0.5 ml-3",
}) => {
  const inputValue = value ?? formik?.values?.[name] ?? "";
  const handleChange = onChange ?? formik?.handleChange;
  const handleBlur = onBlur ?? formik?.handleBlur;
  return (
    <div className={marginBottom}>
      <div className={`flex items-center ${boxBgPadding} ${rounded}`}>
        {icon && <div className="text-gray-400 mr-3">{icon}</div>}
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={inputValue}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full font-gotham outline-none ${textPaddingStyle} tracking-wide ${
            readOnly && "cursor-not-allowed"
          }`}
          readOnly={readOnly}
          min={type === "date" ? minDate : undefined}
        />
      </div>

      {formik?.touched[name] && formik?.errors[name] && (
        <p className={errorMessage}>{formik.errors[name]}</p>
      )}
    </div>
  );
};
