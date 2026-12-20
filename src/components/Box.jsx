const Box = ({ value, isSelected }) => {
  return (
    <div
      className="flex border border-gray-400 w-30 h-30 cursor-pointer justify-center transition hover:bg-amber-50"
      onClick={() => handleSelection(number)}
      style={{
        fontWeight: isSelected ? "bold" : "normal",
        backgroundColor: isSelected ? "red" : "transparent",
      }}
    >
      <h3 className="self-center font-light leading-none text-7xl">{value}</h3>
    </div>
  );
};

export default Box;
