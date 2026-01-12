import { useState, useEffect, useCallback, useRef } from 'react';

interface UseInfiniteScrollOptions<T> {
  fetchData: (page: number, pageSize: number) => Promise<{
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    hasNext: boolean;
  }>;
  pageSize?: number;
  threshold?: number;
  enabled?: boolean;
}

interface UseInfiniteScrollReturn<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  total: number;
  refresh: () => void;
  loadMore: () => void;
  loadingRef: React.RefObject<HTMLDivElement | null>;
}

export function useInfiniteScroll<T>({
  fetchData,
  pageSize = 10,
  threshold = 100,
  enabled = true
}: UseInfiniteScrollOptions<T>): UseInfiniteScrollReturn<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef<HTMLDivElement | null>(null);

  const loadData = useCallback(async (page: number, append: boolean = false) => {
    if (!enabled) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const result = await fetchData(page, pageSize);
      
      if (append) {
        setData(prev => [...prev, ...result.data]);
      } else {
        setData(result.data);
      }
      
      setHasMore(result.hasNext);
      setTotal(result.total);
      setCurrentPage(result.page);
    } catch (err: any) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [fetchData, pageSize, enabled]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      loadData(currentPage + 1, true);
    }
  }, [loading, hasMore, currentPage, loadData]);

  const refresh = useCallback(() => {
    setData([]);
    setCurrentPage(1);
    setHasMore(true);
    setError(null);
    loadData(1, false);
  }, [loadData]);

  // Set up intersection observer for infinite scroll
  useEffect(() => {
    if (!enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      {
        rootMargin: `${threshold}px`,
      }
    );

    observerRef.current = observer;

    if (loadingRef.current) {
      observer.observe(loadingRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasMore, loading, threshold, enabled, loadMore]);

  // Initial load
  useEffect(() => {
    if (enabled) {
      refresh();
    }
  }, [enabled, refresh]);

  return {
    data,
    loading,
    error,
    hasMore,
    total,
    refresh,
    loadMore,
    loadingRef
  };
} 