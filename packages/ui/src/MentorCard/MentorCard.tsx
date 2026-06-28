import type { MentorItem } from '@codejam/data'
import { CodeJamIcon, ICON_SIZES } from '@codejam/icons'
import styles from './MentorCard.module.css'

type MentorCardProps = {
  readonly mentor: MentorItem
  readonly onOpen?: () => void
}

export const MentorCard = ({ mentor, onOpen }: MentorCardProps) => (
  <button type="button" className={styles.card} onClick={onOpen}>
    <span
      className={styles.avatar}
      style={{ background: mentor.tint, color: mentor.ink }}
    >
      {mentor.initials}
    </span>
    <div className={styles.content}>
      <h3 className={styles.name}>{mentor.name}</h3>
      <p className={styles.role}>{mentor.role}</p>
      <p className={styles.rating}>
        <CodeJamIcon
          name="star-filled"
          size={ICON_SIZES.xxs}
          color="var(--amber-500)"
        />
        <span>
          {mentor.rating} · {mentor.students}
        </span>
      </p>
    </div>
  </button>
)