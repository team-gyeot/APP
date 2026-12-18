import { APP_NAME } from '@/constants'
import { descriptionStyle, eyebrowStyle, pageStyle, titleStyle } from './HomePage.css.ts'

export function HomePage() {
  return (
    <section className={pageStyle}>
      <p className={eyebrowStyle}>{APP_NAME}</p>
      <h1 className={titleStyle}>홈</h1>
      <p className={descriptionStyle}>모바일 웹이 준비되었습니다.</p>
    </section>
  )
}
