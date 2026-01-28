export default function SectionSkeleton({ height = '400px' }) {
  return (
    <div className="w-full bg-gray-200 animate-pulse rounded-3xl" style={{ height }} aria-hidden />
  );
}
