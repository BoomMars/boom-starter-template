// hooks/use-tire-data.ts

import { useState, useEffect } from 'react';
import { TireDetailData } from '@/lib/tire-detail-data';

interface UseTireDataOptions {
  enabled?: boolean;
  refetchInterval?: number;
}

interface UseTireDataReturn {
  tire: TireDetailData | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  updateTire: (updates: Partial<TireDetailData>) => Promise<boolean>;
  deleteTire: () => Promise<boolean>;
}

export function useTireData(
  serialNumber: string | undefined,
  options: UseTireDataOptions = {}
): UseTireDataReturn {
  const { enabled = true, refetchInterval } = options;
  
  const [tire, setTire] = useState<TireDetailData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTire = async () => {
    if (!serialNumber || !enabled) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/tires/${serialNumber}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('ไม่พบข้อมูลยาง');
        }
        throw new Error('เกิดข้อผิดพลาดในการโหลดข้อมูล');
      }
      
      const tireData = await response.json();
      setTire(tireData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ');
      setTire(null);
    } finally {
      setLoading(false);
    }
  };

  const updateTire = async (updates: Partial<TireDetailData>): Promise<boolean> => {
    if (!serialNumber) return false;
    
    try {
      const response = await fetch(`/api/tires/${serialNumber}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) {
        throw new Error('ไม่สามารถอัพเดตข้อมูลยางได้');
      }
      
      const updatedTire = await response.json();
      setTire(updatedTire);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการอัพเดต');
      return false;
    }
  };

  const deleteTire = async (): Promise<boolean> => {
    if (!serialNumber) return false;
    
    try {
      const response = await fetch(`/api/tires/${serialNumber}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('ไม่สามารถลบข้อมูลยางได้');
      }
      
      setTire(null);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการลบ');
      return false;
    }
  };

  useEffect(() => {
    fetchTire();
  }, [serialNumber, enabled]);

  useEffect(() => {
    if (refetchInterval && enabled) {
      const interval = setInterval(fetchTire, refetchInterval);
      return () => clearInterval(interval);
    }
  }, [refetchInterval, enabled]);

  return {
    tire,
    loading,
    error,
    refetch: fetchTire,
    updateTire,
    deleteTire,
  };
}

// Hook for tire search functionality
interface UseTireSearchOptions {
  initialQuery?: string;
  limit?: number;
  autoSearch?: boolean;
}

interface SearchFilters {
  status?: string[];
  brand?: string[];
  condition?: string[];
  priceRange?: { min?: number; max?: number };
  mileageRange?: { min?: number; max?: number };
  purchaseDateRange?: { start?: string; end?: string };
  performanceRating?: string[];
  replacementRecommendation?: string[];
}

interface UseTireSearchReturn {
  tires: TireDetailData[];
  loading: boolean;
  error: string | null;
  query: string;
  filters: SearchFilters;
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
  aggregations: any;
  setQuery: (query: string) => void;
  setFilters: (filters: SearchFilters) => void;
  search: () => Promise<void>;
  loadMore: () => Promise<void>;
  clearFilters: () => void;
}

export function useTireSearch(options: UseTireSearchOptions = {}): UseTireSearchReturn {
  const { initialQuery = '', limit = 20, autoSearch = true } = options;
  
  const [tires, setTires] = useState<TireDetailData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [pagination, setPagination] = useState({
    total: 0,
    limit,
    offset: 0,
    hasMore: false,
  });
  const [aggregations, setAggregations] = useState<any>(null);

  const search = async (loadMore = false) => {
    setLoading(true);
    setError(null);
    
    try {
      const offset = loadMore ? pagination.offset + pagination.limit : 0;
      
      const response = await fetch('/api/tires/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          filters,
          limit,
          offset,
          sortBy: 'updatedAt',
          sortOrder: 'desc',
        }),
      });
      
      if (!response.ok) {
        throw new Error('เกิดข้อผิดพลาดในการค้นหา');
      }
      
      const result = await response.json();
      
      if (loadMore) {
        setTires(prev => [...prev, ...result.tires]);
      } else {
        setTires(result.tires);
      }
      
      setPagination(result.pagination);
      setAggregations(result.aggregations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการค้นหา');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = async () => {
    if (pagination.hasMore && !loading) {
      await search(true);
    }
  };

  const clearFilters = () => {
    setFilters({});
    setQuery('');
  };

  useEffect(() => {
    if (autoSearch) {
      const debounceTimer = setTimeout(() => {
        search();
      }, 300);
      
      return () => clearTimeout(debounceTimer);
    }
  }, [query, filters, autoSearch]);

  return {
    tires,
    loading,
    error,
    query,
    filters,
    pagination,
    aggregations,
    setQuery,
    setFilters,
    search: () => search(false),
    loadMore,
    clearFilters,
  };
}

// Hook for tire analytics and insights
interface UseTireAnalyticsReturn {
  analytics: {
    totalTires: number;
    totalValue: number;
    averageAge: number;
    maintenanceCosts: number;
    performanceDistribution: Record<string, number>;
    topBrands: Array<{ brand: string; count: number; avgCost: number }>;
    maintenanceFrequency: Record<string, number>;
    replacementAlerts: TireDetailData[];
  } | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useTireAnalytics(): UseTireAnalyticsReturn {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // For demo purposes, we'll calculate analytics from search results
      const response = await fetch('/api/tires/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: '',
          filters: {},
          limit: 1000, // Get all tires for analytics
          offset: 0,
        }),
      });
      
      if (!response.ok) {
        throw new Error('ไม่สามารถโหลดข้อมูลวิเคราะห์ได้');
      }
      
      const result = await response.json();
      const tires = result.tires as TireDetailData[];
      
      // Calculate analytics
      const totalTires = tires.length;
      const totalValue = tires.reduce((sum, tire) => sum + tire.purchasePrice, 0);
      const maintenanceCosts = tires.reduce((sum, tire) => sum + tire.totalMaintenanceCost, 0);
      
      const averageAge = tires.reduce((sum, tire) => {
        const purchaseDate = new Date(tire.purchaseDate);
        const ageInDays = (Date.now() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24);
        return sum + ageInDays;
      }, 0) / totalTires;
      
      const performanceDistribution = tires.reduce((acc, tire) => {
        acc[tire.analytics.performanceRating] = (acc[tire.analytics.performanceRating] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const brandStats = tires.reduce((acc, tire) => {
        if (!acc[tire.brand]) {
          acc[tire.brand] = { count: 0, totalCost: 0 };
        }
        acc[tire.brand].count++;
        acc[tire.brand].totalCost += tire.purchasePrice;
        return acc;
      }, {} as Record<string, { count: number; totalCost: number }>);
      
      const topBrands = Object.entries(brandStats)
        .map(([brand, stats]) => ({
          brand,
          count: stats.count,
          avgCost: stats.totalCost / stats.count
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
      
      const maintenanceFrequency = tires.reduce((acc, tire) => {
        tire.maintenanceHistory.forEach(record => {
          acc[record.type] = (acc[record.type] || 0) + 1;
        });
        return acc;
      }, {} as Record<string, number>);
      
      const replacementAlerts = tires.filter(tire => 
        tire.analytics.replacementRecommendation === 'IMMEDIATE' ||
        tire.analytics.replacementRecommendation === 'SOON'
      );
      
      setAnalytics({
        totalTires,
        totalValue,
        averageAge: Math.round(averageAge),
        maintenanceCosts,
        performanceDistribution,
        topBrands,
        maintenanceFrequency,
        replacementAlerts,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการโหลดข้อมูลวิเคราะห์');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return {
    analytics,
    loading,
    error,
    refresh: fetchAnalytics,
  };
}