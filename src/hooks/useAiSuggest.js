import { useState, useRef, useCallback } from 'react';
import { toast } from 'sonner';
import { requestAiWorkspaceSuggestions } from '../services/aiService';

export function useAiSuggest() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  
  // Ref to prevent duplicate simultaneous executions and manage abort controllers
  const abortControllerRef = useRef(null);
  const lastParamsRef = useRef(null);

  const generateSuggestions = useCallback(async (params) => {
    // Duplicate prevention: If already loading, ignore redundant clicks
    if (loading) {
      toast.warning('AI is already analyzing workspace options. Please wait a moment.');
      return;
    }

    // Cancel any previous pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    lastParamsRef.current = params;

    setLoading(true);
    setError(null);

    const toastId = toast.loading('ProDesk AI is analyzing availability and optimizing match scores...');

    try {
      const result = await requestAiWorkspaceSuggestions({
        ...params,
        signal: controller.signal
      });

      setData(result);
      toast.success('AI recommendations ready!', { id: toastId });
      return result;
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('AI request was aborted.');
        return;
      }
      
      const errorMsg = err.message || 'Failed to fetch AI suggestions. Please try again.';
      setError(errorMsg);
      toast.error(errorMsg, { id: toastId });
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  }, [loading]);

  const retry = useCallback(() => {
    if (lastParamsRef.current) {
      generateSuggestions(lastParamsRef.current);
    } else {
      toast.info('No previous AI query to retry.');
    }
  }, [generateSuggestions]);

  const clear = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return {
    loading,
    data,
    error,
    generateSuggestions,
    retry,
    clear
  };
}
