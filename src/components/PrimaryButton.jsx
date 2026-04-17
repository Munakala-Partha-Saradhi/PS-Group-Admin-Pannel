export const PrimaryButton = ({ onClick, name, type = "submit", disabled }) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`w-full font-gotham font-medium rounded-full py-2 sm:py-3 text-sm tracking-wider transition
       bg-[#1f3c88] hover:bg-[#182f6b] text-white
      `}
    >
      {name}
    </button>
  );
};
