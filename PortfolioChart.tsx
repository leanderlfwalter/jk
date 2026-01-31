import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { PerformancePoint } from '../types';

interface PortfolioChartProps {
  data: PerformancePoint[];
  investorName: string;
}

const PortfolioChart: React.FC<PortfolioChartProps> = ({ data, investorName }) => {
  // Transform data for the chart to show cumulative growth (simplified logic for demo)
  // We assume starting at 100 base.
  let currentInvestor = 100;
  let currentMarket = 100;
  
  const chartData = data.map(point => {
    currentInvestor = currentInvestor * (1 + point.investorReturn / 100);
    currentMarket = currentMarket * (1 + point.marketReturn / 100);
    return {
      year: point.year.toString(),
      [investorName]: Math.round(currentInvestor),
      "S&P 500": Math.round(currentMarket)
    };
  });

  // Add initial point
  chartData.unshift({ year: (data[0].year - 1).toString(), [investorName]: 100, "S&P 500": 100 });

  return (
    <div className="h-[300px] w-full mt-6 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Performance vs Market</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="year" 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#64748b', fontSize: 12}}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#64748b', fontSize: 12}}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Line 
            type="monotone" 
            dataKey={investorName} 
            stroke="#2563eb" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#2563eb', strokeWidth: 0 }}
            activeDot={{ r: 6 }} 
          />
          <Line 
            type="monotone" 
            dataKey="S&P 500" 
            stroke="#94a3b8" 
            strokeWidth={2} 
            strokeDasharray="5 5" 
            dot={{ r: 3, fill: '#94a3b8', strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PortfolioChart;
