import { descriptionStyle, pageStyle, titleStyle } from './RecordPage.css.ts'

export function RecordPage() {
  return (
    <section className={pageStyle}>
      <h1 className={titleStyle}>기록</h1>
      <p className={descriptionStyle}>오늘 기록을 적는 화면입니다.</p>
    </section>
  )
}
