import { descriptionStyle, pageStyle, titleStyle } from './SummaryPage.css.ts'

export function SummaryPage() {
  return (
    <section className={pageStyle}>
      <h1 className={titleStyle}>요약</h1>
      <p className={descriptionStyle}>주간 요약을 보는 화면입니다.</p>
    </section>
  )
}
