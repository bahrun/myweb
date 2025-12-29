import { UseFetchOptions } from 'nuxt/dist/app/composables';
import { AsyncData } from 'nuxt/dist/app/composables/asyncData';
import type { FetchError } from 'ofetch';

export default function useApi(
    path: string | (() => string),
    opts?: UseFetchOptions<any> | undefined
): AsyncData<any, FetchError<any> | null> {
    const config = useRuntimeConfig();

    return useFetch(path, {
        transform: data => data.data,
        baseURL: config.public.apiUrl,
        ...opts,
    });
}
