import React from "react";

const InputField = ({
  icon,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  rightIcon,
  onRightIconClick,
}) => {
  return (
    <div className="flex items-center bg-white rounded-full px-4 py-3 text-gray-700">
      {icon && <div className="mr-3 text-gray-500">{icon}</div>}

      <input
        type={type}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none text-sm"
      />

      {rightIcon && (
        <button type="button" onClick={onRightIconClick} className="ml-2">
          {rightIcon}
        </button>
      )}
    </div>
  );
};

export default InputField;
