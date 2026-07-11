export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-10">

      <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

      <h2 className="mt-6 text-xl font-bold">
        Researching Company...
      </h2>

      <p className="text-gray-500 mt-2">
        AI is analyzing financial information.
      </p>

    </div>
  );
}