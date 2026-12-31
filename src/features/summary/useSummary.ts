import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getGoalSetup, getSummary, mockToday, saveGoal, type Period } from './summaryData'

const summaryKey = ['youth-summary']
const goalKey = ['youth-goal-setup']

export function useSummary(period: Period) {
  const date = mockToday
  return useQuery({
    queryKey: [...summaryKey, period, date],
    queryFn: () => getSummary(period, date),
  })
}

export function useGoalSetup() {
  return useQuery({ queryKey: goalKey, queryFn: getGoalSetup })
}

export function useSaveGoal() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: saveGoal,
    onSuccess: async (goal) => {
      queryClient.setQueryData(
        goalKey,
        (data: Awaited<ReturnType<typeof getGoalSetup>> | undefined) =>
          data ? { ...data, goal } : data,
      )
      await queryClient.invalidateQueries({ queryKey: summaryKey })
    },
  })
}
