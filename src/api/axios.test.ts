import { describe, expect, it } from 'vitest'
import { http, HttpResponse } from 'msw'
import { server } from '@/test/mocks/server'
import { ApiError } from './error'
import { apiClient } from './axios'

function envelope<T>(result: T) {
  return { isSuccess: true, code: 'COMMON200', message: 'OK', result }
}

describe('apiClient', () => {
  it('성공 envelope를 그대로 반환한다', async () => {
    server.use(http.get('*/health', () => HttpResponse.json(envelope({ ok: true }))))

    const { data } = await apiClient.get('/health')

    expect(data.result.ok).toBe(true)
  })

  it('isSuccess가 false면 ApiError를 던진다', async () => {
    server.use(
      http.get('*/health', () =>
        HttpResponse.json({
          isSuccess: false,
          code: 'COMMON400',
          message: '잘못된 요청입니다.',
          result: null,
        }),
      ),
    )

    await expect(apiClient.get('/health')).rejects.toBeInstanceOf(ApiError)
  })
})
