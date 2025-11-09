const Skeleton = () => {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="mb-4 break-inside-avoid">
            <div className="animate-pulse bg-gray-300 rounded-lg h-64 w-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skeleton;
