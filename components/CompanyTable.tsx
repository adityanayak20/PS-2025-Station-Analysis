import React, { useState, useMemo, useRef, useEffect } from 'react';
import { InternshipData } from '../types';
import { Icons } from './Icons';

type SortKey = keyof InternshipData;
type SortDirection = 'ascending' | 'descending';

interface SortConfig {
    key: SortKey;
    direction: SortDirection;
}

const CompanyTable: React.FC<{ data: InternshipData[] }> = ({ data }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<SortConfig | null>({ key: 'stipendHD', direction: 'descending' });
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const [openFilter, setOpenFilter] = useState<'location' | 'domain' | null>(null);
    const [locationFilters, setLocationFilters] = useState<Set<string>>(new Set());
    const [domainFilters, setDomainFilters] = useState<Set<string>>(new Set());
    const filterRef = useRef<HTMLDivElement>(null);

    const uniqueLocations = useMemo(() => Array.from(new Set(data.map(d => d.location.split('/')[0].trim()))).sort(), [data]);
    const uniqueDomains = useMemo(() => Array.from(new Set(data.map(d => d.domain))).sort(), [data]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
                setOpenFilter(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const filteredData = useMemo(() => {
        return data.filter(item => {
            const searchMatch = item.stationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.domain.toLowerCase().includes(searchTerm.toLowerCase());
            
            const location = item.location.split('/')[0].trim();
            const locationMatch = locationFilters.size === 0 || locationFilters.has(location);
            const domainMatch = domainFilters.size === 0 || domainFilters.has(item.domain);

            return searchMatch && locationMatch && domainMatch;
        });
    }, [data, searchTerm, locationFilters, domainFilters]);

    const sortedData = useMemo(() => {
        let sortableItems = [...filteredData];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];
                
                if (aValue < bValue) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [filteredData, sortConfig]);

    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return sortedData.slice(startIndex, startIndex + itemsPerPage);
    }, [sortedData, currentPage]);
    
    const totalPages = Math.ceil(sortedData.length / itemsPerPage);

    const requestSort = (key: SortKey) => {
        let direction: SortDirection = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
        setCurrentPage(1);
    };
    
    const toggleFilter = (filter: 'location' | 'domain') => {
        setOpenFilter(prev => prev === filter ? null : filter);
    };

    const handleFilterChange = (value: string, type: 'location' | 'domain') => {
        const updater = type === 'location' ? setLocationFilters : setDomainFilters;
        updater(prev => {
            const newSet = new Set(prev);
            if (newSet.has(value)) {
                newSet.delete(value);
            } else {
                newSet.add(value);
            }
            return newSet;
        });
        setCurrentPage(1);
    };

    const clearFilters = (type: 'location' | 'domain') => {
        const updater = type === 'location' ? setLocationFilters : setDomainFilters;
        updater(new Set());
        setOpenFilter(null);
        setCurrentPage(1);
    };

    const formatCurrency = (value: number) => {
        if (value === 0) return 'N/A';
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };
    
    const FilterDropdown: React.FC<{
        options: string[],
        selected: Set<string>,
        onChange: (value: string) => void,
        onClear: () => void
    }> = ({ options, selected, onChange, onClear }) => (
        <div className="absolute top-full left-0 mt-2 bg-white border border-slate-200 rounded-md shadow-lg z-10 w-60">
            <div className="max-h-60 overflow-y-auto p-1">
                {options.map(option => (
                    <label key={option} className="flex items-center space-x-2 p-2 text-sm text-slate-700 hover:bg-slate-100 rounded cursor-pointer">
                        <input type="checkbox" checked={selected.has(option)} onChange={() => onChange(option)} className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                        <span>{option}</span>
                    </label>
                ))}
            </div>
            <div className="p-2 border-t border-slate-200">
                <button onClick={onClear} className="text-xs text-sky-600 hover:underline w-full text-left font-semibold">Clear Filter</button>
            </div>
        </div>
    );

    const SortableHeader: React.FC<{ sortKey: SortKey, children: React.ReactNode }> = ({ sortKey, children }) => {
        const isSorted = sortConfig?.key === sortKey;
        const icon = isSorted ? (sortConfig.direction === 'ascending' ? <Icons.sortUp /> : <Icons.sortDown />) : <Icons.sortNone />;
        return (
            <th onClick={() => requestSort(sortKey)} className="p-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100">
                <div className="flex items-center">
                    {children}
                    <span className="ml-1.5">{icon}</span>
                </div>
            </th>
        );
    };

    return (
        <div>
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search by company, location, or domain..."
                    className="w-full p-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                />
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <SortableHeader sortKey="stationName">Company</SortableHeader>
                            <th className="p-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 relative" ref={openFilter === 'location' ? filterRef : null}>
                                <div className="flex items-center" onClick={() => toggleFilter('location')}>
                                    Location 
                                    <span className={`ml-1.5 ${locationFilters.size > 0 ? 'text-sky-600' : ''}`}><Icons.filter /></span>
                                </div>
                                {openFilter === 'location' && <FilterDropdown options={uniqueLocations} selected={locationFilters} onChange={(val) => handleFilterChange(val, 'location')} onClear={() => clearFilters('location')} />}
                            </th>
                             <th className="p-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 relative" ref={openFilter === 'domain' ? filterRef : null}>
                                <div className="flex items-center" onClick={() => toggleFilter('domain')}>
                                    Domain
                                    <span className={`ml-1.5 ${domainFilters.size > 0 ? 'text-sky-600' : ''}`}><Icons.filter /></span>
                                </div>
                                {openFilter === 'domain' && <FilterDropdown options={uniqueDomains} selected={domainFilters} onChange={(val) => handleFilterChange(val, 'domain')} onClear={() => clearFilters('domain')} />}
                            </th>
                            <SortableHeader sortKey="stipendFD">Stipend (FD)</SortableHeader>
                            <SortableHeader sortKey="stipendHD">Stipend (HD)</SortableHeader>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {paginatedData.map((item) => (
                            <tr key={item.stationId + item.slNo} className="hover:bg-slate-50">
                                <td className="p-3 text-sm text-slate-800 whitespace-nowrap">{item.stationName}</td>
                                <td className="p-3 text-sm text-slate-500 whitespace-nowrap">{item.location}</td>
                                <td className="p-3 text-sm text-slate-500 whitespace-nowrap">{item.domain}</td>
                                <td className="p-3 text-sm text-slate-500 whitespace-nowrap">{formatCurrency(item.stipendFD)}</td>
                                <td className="p-3 text-sm text-sky-600 font-semibold whitespace-nowrap">{formatCurrency(item.stipendHD)}</td>
                            </tr>
                        ))}
                         {paginatedData.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center p-4 text-slate-500">
                                    No matching records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {totalPages > 1 && (
                <div className="flex justify-between items-center mt-4">
                    <span className="text-sm text-slate-500">
                        Page {currentPage} of {totalPages}
                    </span>
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-3 py-1 bg-white border border-slate-300 text-sm rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="px-3 py-1 bg-white border border-slate-300 text-sm rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CompanyTable;