type TopbarProps = {
  title: string;
  subtitle?: string;
};

export default function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{title}</h1>
      {subtitle && (
        <p className="mt-2 text-sm md:text-base text-slate-500">{subtitle}</p>
      )}
    </div>
  );
}
