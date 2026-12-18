import { http, HttpResponse } from 'msw'

export const handlers = [
  http.get('*/health', () =>
    HttpResponse.json({
      isSuccess: true,
      code: 'COMMON200',
      message: 'OK',
      result: { ok: true },
    }),
  ),
]
