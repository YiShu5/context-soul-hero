function BrandMark({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-3 text-[21px] font-medium text-black sm:text-[26px] ${className}`}>
      <span>Context Soul</span>
      <span className="mb-1 text-[25px] font-medium leading-none sm:text-[30px]">&#10033;</span>
    </span>
  );
}

export default BrandMark;
