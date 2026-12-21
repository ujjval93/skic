const PageHeading = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="min-w-0">
    <h1 className="text-xl font-bold leading-7 text-[#1C1917] sm:text-2xl">
      {title}
    </h1>
    <p className="mt-1 text-[12px] leading-5 text-[#78716C] sm:text-[13px]">
      {description}
    </p>
  </div>
);

export default PageHeading;