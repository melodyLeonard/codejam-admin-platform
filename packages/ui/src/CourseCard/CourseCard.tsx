import type { CourseItem } from '@codejam/data'
import { CodeJamIcon, ICON_SIZES } from '@codejam/icons'
import styles from './CourseCard.module.css'

type CourseCardProps = {
  readonly course: CourseItem
  readonly enrolled?: boolean
  readonly onOpen?: () => void
}

const resolvePriceColor = (price: string): string =>
  price === 'Free' ? 'var(--green-600)' : 'var(--ink-900)'

type CourseMediaProps = {
  readonly course: CourseItem
  readonly enrolled: boolean
}

const CourseMedia = ({ course, enrolled }: CourseMediaProps) => (
  <div className={styles.media} style={{ background: course.tint }}>
    <CodeJamIcon
      name={course.icon}
      size={ICON_SIZES.hero}
      color={course.ink}
    />
    <span className={styles.categoryBadge}>{course.category}</span>
    {enrolled ? <span className={styles.enrolledBadge}>Enrolled</span> : null}
  </div>
)

type CourseBodyProps = {
  readonly course: CourseItem
}

const CourseBody = ({ course }: CourseBodyProps) => (
  <div className={styles.body}>
    <h3 className={styles.title}>{course.title}</h3>
    <p className={styles.meta}>
      {course.lessons} lessons · {course.mentor}
    </p>
    <div className={styles.footer}>
      <p className={styles.rating}>
        <CodeJamIcon
          name="star-filled"
          size={ICON_SIZES.sm}
          color="var(--amber-500)"
        />
        {course.rating}
      </p>
      <p
        className={styles.price}
        style={{ color: resolvePriceColor(course.price) }}
      >
        {course.price}
      </p>
    </div>
  </div>
)

export const CourseCard = ({
  course,
  enrolled = false,
  onOpen,
}: CourseCardProps) => (
  <button type="button" className={styles.card} onClick={onOpen}>
    <CourseMedia course={course} enrolled={enrolled} />
    <CourseBody course={course} />
  </button>
)