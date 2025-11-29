import { useState, useEffect } from 'react';
import { TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';

export function StatsCards() {
  const [animatedValues, setAnimatedValues] = useState({
    revenue: 0,
    users: 0,
    orders: 0,
    growth: 0
  });

  const targetValues = {
    revenue: 45231,
    users: 1234,
    orders: 856,
    growth: 12.5
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setAnimatedValues({
        revenue: Math.floor(targetValues.revenue * progress),
        users: Math.floor(targetValues.users * progress),
        orders: Math.floor(targetValues.orders * progress),
        growth: parseFloat((targetValues.growth * progress).toFixed(1))
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedValues(targetValues);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const cards = [
    {
      title: 'Total Pendapatan',
      value: `Rp ${animatedValues.revenue.toLocaleString('id-ID')}`,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Pengguna Aktif',
      value: animatedValues.users.toLocaleString('id-ID'),
      icon: Users,
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Total Pesanan',
      value: animatedValues.orders.toLocaleString('id-ID'),
      icon: ShoppingCart,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Pertumbuhan',
      value: `${animatedValues.growth}%`,
      icon: TrendingUp,
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${card.bgColor}`}>
              <card.icon className={`w-6 h-6 ${card.textColor}`} />
            </div>
            <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${card.color} animate-pulse`} />
          </div>
          <p className="text-slate-600 mb-2">{card.title}</p>
          <p className={`${card.textColor}`}>{card.value}</p>
        </div>
      ))}
    </div>
  );
}
