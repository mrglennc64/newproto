export interface CacheConfig {
  ttl: number;
  staleWhileRevalidate: boolean;
  prefetch: boolean;
}
