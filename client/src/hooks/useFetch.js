import { useEffect, useState } from 'react';
import api from '../utils/axiosInstance.js';

export default function useFetch(url, initialValue = []) {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    api.get(url)
      .then((res) => active && setData(res.data))
      .catch((err) => active && setError(err.response?.data?.message || err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [url]);

  return { data, setData, loading, error };
}
