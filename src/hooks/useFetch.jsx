//custom hook bắt buộc là hàm đồng bộ
import { useState, useEffect } from "react"
export function useFetch(url) {
    const [fetchInfo, setFetchInfo] = useState({ data: null, error: null, loading: true })

    useEffect(() => {
        const controller = new AbortController();
        async function fetchData() {
            setFetchInfo({ data: null, error: null, loading: true });
            try {
                const res = await fetch(url, { signal: controller.signal })
                if (!res.ok) {
                    throw new Error(`Lỗi HTTP :${res.status} `);
                }
                const data = await res.json();
                setFetchInfo({ data: data, error: null, loading: false })

            }
            catch (error) {
                if (error.name === "AbortError") { return }
                setFetchInfo({ data: null, error: error.message, loading: false })
            }
        }
        fetchData()
        return () => { controller.abort() }
    }, [url])
    return fetchInfo
}