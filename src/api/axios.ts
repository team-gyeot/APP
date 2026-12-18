import axios, { type AxiosError } from 'axios'
import { ApiError } from './error'
import { isApiEnvelope } from './unwrap'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api'

export const apiClient = axios.create({
  baseURL,
  timeout: 15_000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

type ErrorBody = {
  isSuccess?: boolean
  message?: string
  code?: string
  result?: unknown
}

function toApiError(error: AxiosError<ErrorBody>) {
  const { status, data } = error.response ?? {}
  return new ApiError(data?.message ?? error.message, status ?? 0, data?.code ?? 'HTTP_ERROR', data)
}

apiClient.interceptors.response.use(
  (response) => {
    const payload = response.data
    if (isApiEnvelope(payload) && payload.isSuccess === false) {
      throw new ApiError(
        payload.message || '요청에 실패했습니다.',
        response.status,
        payload.code || 'API_ERROR',
        payload,
      )
    }
    return response
  },
  (error: AxiosError<ErrorBody>) => {
    if (error.response) {
      throw toApiError(error)
    }

    if (error.request) {
      throw new ApiError('네트워크 연결을 확인해 주세요.', 0, 'NETWORK_ERROR')
    }

    throw new ApiError(error.message || '알 수 없는 오류가 발생했습니다.', 0, 'UNKNOWN')
  },
)
