export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="text-3xl bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
        SeekhoDo
      </div>
      <p className="text-sm text-gray-600 italic">(Seekho bhi, Sikhao bhi.)</p>
    </div>
  );
}
