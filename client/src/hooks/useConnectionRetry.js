import { useState, useRef, useEffect, useCallback } from "react";

/**
 * useConnectionRetry.js
 * Declarative async retry hook with exponential backoff and unmount cancellation
 * tailored for flaky rural 2G/3G API operations.
 *
 * Author: Kunal Saukhiya | Sprint 6
 */
export function useConnectionRetry({ maxRetries = 2, baseDelayMs = 450 } = {}) {
  const [loading, setLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [error, setError] = useState(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const executeWithRetry = useCallback(
    async (asyncFn) => {
      if (isMountedRef.current) {
        setLoading(true);
        setError(null);
        setRetryCount(0);
      }

      let attempt = 0;
      while (attempt <= maxRetries) {
        try {
          const result = await asyncFn();
          if (isMountedRef.current) setLoading(false);
          return result;
        } catch (err) {
          attempt += 1;
          if (attempt > maxRetries) {
            if (isMountedRef.current) {
              setError(err);
              setLoading(false);
            }
            throw err;
          }
          if (isMountedRef.current) setRetryCount(attempt);
          const delay = baseDelayMs * Math.pow(2, attempt - 1);
          await new Promise((resolve) => setTimeout(resolve, delay));
          if (!isMountedRef.current) return null;
        }
      }
      return null;
    },
    [maxRetries, baseDelayMs]
  );

  return { executeWithRetry, loading, retryCount, error };
}

export default useConnectionRetry;
