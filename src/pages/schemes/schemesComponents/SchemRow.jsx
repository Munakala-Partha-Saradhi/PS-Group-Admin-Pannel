const SchemRow = ({ item }) => {
  return (
    <>
      <div
        className="mx-4 my-2 flex justify-between md:justify-around items-center
      px-6 py-3
      bg-white/10 rounded-xl
       text-xs xl:text-sm backdrop-blur-md"
      >
        <span className="text-gray-200">{item.units}</span>

        <span className="font-semibold text-yellow-400">{item.payout}</span>
      </div>
    </>
  );
};
export default SchemRow;
