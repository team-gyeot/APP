import { Link } from 'react-router'
import { ROUTES } from '@/constants'
import { descriptionStyle, pageStyle, titleStyle } from './NotFoundPage.css.ts'

export function NotFoundPage() {
  return (
    <section className={pageStyle}>
      <h1 className={titleStyle}>페이지를 찾을 수 없어요</h1>
      <p className={descriptionStyle}>주소가 바뀌었거나 없는 화면입니다.</p>
      <Link to={ROUTES.home}>홈으로</Link>
    </section>
  )
}
