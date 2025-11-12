
import React, { useMemo } from 'react';
import { InternshipData } from '../types';
import CompanyTable from './CompanyTable';
import LocationDistributionChart from './LocationDistributionChart';
import StatCard from './StatCard';
import StipendDistributionChart from './StipendDistributionChart';
import DomainDistributionChart from './DomainDistributionChart';
import { Icons } from './Icons';

interface DashboardProps {
    data: InternshipData[];
    isFiltered: boolean;
    setFiltered: (isFiltered: boolean) => void;
    allDomains: string[];
    selectedDomain: string;
    setSelectedDomain: (domain: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ data, isFiltered, setFiltered, allDomains, selectedDomain, setSelectedDomain }) => {
    
    const stats = useMemo(() => {
        if (data.length === 0) {
            return {
                total: 0,
                avgStipend: 0,
                maxStipend: 0,
                topLocation: 'N/A'
            };
        }

        const total = data.length;
        const totalStipend = data.reduce((sum, item) => sum + item.stipendHD, 0);
        const avgStipend = totalStipend / total;
        const maxStipend = Math.max(...data.map(item => item.stipendHD));

        // Fix: Cast the initial empty object to `Record<string, number>` to ensure correct type inference.
        // This resolves an error where an arithmetic operation was attempted on an `unknown` type during sorting.
        const locationCounts = data.reduce((acc, item) => {
            acc[item.location] = (acc[item.location] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const topLocation = Object.entries(locationCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

        return { total, avgStipend, maxStipend, topLocation };
    }, [data]);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <div className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-6">
                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">PS 2025 Station Analysis</h1>
                    <p className="text-slate-600 mt-2 text-base sm:text-lg">
                        An interactive dashboard for analyzing qualifying internship stipends for Higher Degree students.
                    </p>
                </header>

                <div className="mb-8 p-4 bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                         <label htmlFor="filter-toggle" className="flex items-center cursor-pointer">
                            <span className="mr-3 text-slate-700 font-medium">Show HD Qualifying Only</span>
                            <div className="relative">
                                <input 
                                    type="checkbox" 
                                    id="filter-toggle" 
                                    className="sr-only peer" 
                                    checked={isFiltered} 
                                    onChange={() => setFiltered(!isFiltered)} 
                                />
                                <div className="w-14 h-8 bg-slate-300 rounded-full peer-checked:bg-sky-500 transition-colors"></div>
                                <div className="absolute left-1 top-1 bg-white w-6 h-6 rounded-full shadow-md transform transition-transform peer-checked:translate-x-full"></div>
                            </div>
                        </label>
                        <div className="flex items-center">
                            <label htmlFor="domain-filter" className="mr-3 text-slate-700 font-medium">Filter by Domain</label>
                            <select 
                                id="domain-filter"
                                value={selectedDomain}
                                onChange={(e) => setSelectedDomain(e.target.value)}
                                className="p-2 border border-slate-300 rounded-md bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            >
                                {allDomains.map(domain => (
                                    <option key={domain} value={domain}>{domain}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                     <p className="text-sm text-slate-500 mt-3">
                        {isFiltered ? 
                            "Showing only valid HD internships. A valid entry has an HD stipend greater than zero, and greater than or equal to the FD stipend." :
                            "Showing all available internships."
                        }
                    </p>
                </div>


                <main>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                       <StatCard title="Total Internships" value={stats.total.toString()} icon={<Icons.briefcase />} />
                       <StatCard title="Highest HD Stipend" value={formatCurrency(stats.maxStipend)} icon={<Icons.trendingUp />} />
                       <StatCard title="Average HD Stipend" value={formatCurrency(stats.avgStipend)} icon={<Icons.cash />} />
                       <StatCard title="Top Location" value={stats.topLocation} icon={<Icons.mapPin />} />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                             <h2 className="text-xl font-semibold text-slate-800 mb-4">HD Stipend Distribution</h2>
                             <StipendDistributionChart data={data} />
                        </div>
                         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <h2 className="text-xl font-semibold text-slate-800 mb-4">Domain Distribution</h2>
                             <DomainDistributionChart data={data} />
                        </div>
                    </div>

                     <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
                        <h2 className="text-xl font-semibold text-slate-800 mb-4">Top 10 Locations</h2>
                         <LocationDistributionChart data={data} />
                    </div>

                    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-200">
                        <CompanyTable data={data} />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;