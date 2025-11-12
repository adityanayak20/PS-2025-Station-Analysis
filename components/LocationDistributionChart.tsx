
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { InternshipData } from '../types';

const COLORS = ['#3b82f6', '#10b981', '#f97316', '#ef4444', '#8b5cf6', '#ec4899', '#f59e0b', '#14b8a6', '#6366f1', '#d946ef', '#0ea5e9'];

const LocationDistributionChart: React.FC<{ data: InternshipData[] }> = ({ data }) => {

    const chartData = useMemo(() => {
        // Fix: Cast the initial empty object to `Record<string, number>` to ensure correct type inference for `locationCounts`.
        // This resolves arithmetic errors on `unknown` types in sorting and reducing operations.
        const locationCounts = data.reduce((acc, item) => {
            const location = item.location.split('/')[0].trim();
            acc[location] = (acc[location] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const sortedLocations = Object.entries(locationCounts)
            .sort(([, a], [, b]) => b - a);

        const top10 = sortedLocations.slice(0, 10);
        const otherCount = sortedLocations.slice(10).reduce((sum, [, count]) => sum + count, 0);

        const finalData = top10.map(([name, value]) => ({ name, value }));
        if (otherCount > 0) {
            finalData.push({ name: 'Other', value: otherCount });
        }
        
        return finalData;

    }, [data]);
    
    return (
        <div style={{ width: '100%', height: 300 }}>
             <ResponsiveContainer>
                <PieChart>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#ffffff',
                            borderColor: '#e2e8f0',
                            color: '#1e293b'
                        }}
                    />
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius="80%"
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        fontSize={12}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                     <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{fontSize: "12px", color: "#334155"}}/>
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default LocationDistributionChart;