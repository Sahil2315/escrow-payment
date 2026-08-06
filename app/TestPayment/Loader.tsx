type LoaderProps = {
  size?: number;
  className?: string;
};

export default function Loader({
  size = 48,
  className = "",
}: LoaderProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className="animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      />
    </div>
  );
}