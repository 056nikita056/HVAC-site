export function StatsStrip() {
  const stats = [
    { value: '8+ лет', label: 'на рынке Тюмени' },
    { value: '1 200+', label: 'установок в год' },
    { value: '4.9 ★', label: 'средняя оценка клиентов' },
    { value: '24 часа', label: 'время выезда сервиса' },
  ];

  return (
    <section className="bg-[#F0F4F8] py-12">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-[32px] md:text-[40px] font-bold text-[var(--primary-brand)] mb-2">
                {stat.value}
              </div>
              <div className="text-[14px] md:text-[16px] text-[var(--text-secondary)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
