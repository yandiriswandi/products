/* eslint-disable @typescript-eslint/no-explicit-any */
import useSWR from 'swr'
import { fetcher } from '@/helpers'

export default function useFetcher<T = any>({
  enabled = true,
  path,
}: {
  enabled?: boolean
  path?: string
}) {
  const { data, isLoading, isValidating, mutate } = useSWR<T>(
    [enabled ? `https://dummyjson.com/${path}` : ''],
    ([url]) => fetcher(url),
    { revalidateOnFocus: true },
  )

  return { data, isLoading: isLoading || isValidating, mutate }
}
