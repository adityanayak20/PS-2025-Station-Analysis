import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { InternshipData } from '../types';

const BUCKETS = [
  { max: 25000, label: '0-25k' },
  { max: 50000, label: '25-50k' },
  { max: 75000, label: '50-75k' },
  { max: 100000, label: '75-100k' },
  { max: 150000, label: '100-150k' },
  { max: Infinity, label: '150k+' },
];

const COLORS = ['#3b82f6', '#10b981', '#f97316', '#ef4444', '#8b5cf6', '#ec4899'];

const StipendDistributionChart: React.FC<{ data: InternshipData[] }> = ({ data }) => {
    
    const chartData = useMemo(() => {
        const counts = BUCKETS.map(() => 0);
        data.forEach(item => {
            for (let i = 0; i < BUCKETS.length; i++) {
                if (item.stipendHD <= BUCKETS[i].max) {
                    counts[i]++;
                    break;
                }
            }
        });
        
        let prevMax = 0;
        return BUCKETS.map((bucket, index) => {
            const range = bucket.label;
            prevMax = bucket.max;
            return { name: range, count: counts[index] };
        });

    }, [data]);

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip
                        cursor={{ fill: 'rgba(226, 232, 240, 0.5)' }}
                        contentStyle={{
                            backgroundColor: '#ffffff',
                            borderColor: '#e2e8f0',
                            color: '#1e293b'
                        }}
                    />
                    <Bar dataKey="count" name="Companies" fill="#22d3ee">
                       {chartData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                       ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default StipendDistributionChart;