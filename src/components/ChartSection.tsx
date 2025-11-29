import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

const dataLine = [
  { name: 'Jan', penjualan: 4000, pendapatan: 2400 },
  { name: 'Feb', penjualan: 3000, pendapatan: 1398 },
  { name: 'Mar', penjualan: 2000, pendapatan: 9800 },
  { name: 'Apr', penjualan: 2780, pendapatan: 3908 },
  { name: 'Mei', penjualan: 1890, pendapatan: 4800 },
  { name: 'Jun', penjualan: 2390, pendapatan: 3800 },
  { name: 'Jul', penjualan: 3490, pendapatan: 4300 },
];

const dataBar = [
  { name: 'Elektronik', nilai: 4000 },
  { name: 'Pakaian', nilai: 3000 },
  { name: 'Makanan', nilai: 2000 },
  { name: 'Buku', nilai: 2780 },
  { name: 'Olahraga', nilai: 1890 },
];

export function ChartSection() {
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-slate-900">Analisis Data</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setChartType('line')}
            className={`px-4 py-2 rounded-lg transition-all ${
              chartType === 'line'
                ? 'bg-blue-500 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Grafik Garis
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`px-4 py-2 rounded-lg transition-all ${
              chartType === 'bar'
                ? 'bg-blue-500 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Grafik Batang
          </button>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={dataLine}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="penjualan" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="pendapatan" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                dot={{ fill: '#8b5cf6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          ) : (
            <BarChart data={dataBar}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="nilai" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
