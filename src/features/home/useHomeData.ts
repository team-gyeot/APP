import { useQuery } from '@tanstack/react-query'
import { getHomeData } from './homeData'

export function useHomeData() {
  return useQuery({ queryKey: ['youth-home'], queryFn: getHomeData })
}
