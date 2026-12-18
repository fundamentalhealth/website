import {useEffect, useState} from "react";

export const useFetch = <T,>(url: string) => {
    const[state, setState] = useState<{data: T | null, loading: boolean, error: string | null}>({
        data: null, loading: true, error: null
    });
    useEffect(() => {
        let active = true;
        setState({data: null, loading: true, error: null});
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                return response.json();
            })
            .then((data: T) => {
                if (active) {
                    setState({data, loading: false, error: null});
                }
            })
            .catch((error: unknown) => {
                if (active) {
                    setState({
                        data: null,
                        loading: false,
                        error: error instanceof Error ? error.message : 'Unknown request error'
                    });
                }
            });
        return () => {
            active = false;
        };
    }, [url])

    return state;
}