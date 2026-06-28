import styles from './DataTable.module.css'

type DataTableColumn<T> = {
  readonly key: keyof T
  readonly label: string
}

type DataTableProps<T extends object> = {
  readonly columns: readonly DataTableColumn<T>[]
  readonly rows: readonly T[]
  readonly rowKey: keyof T
}

export const DataTable = <T extends object>({
  columns,
  rows,
  rowKey,
}: DataTableProps<T>) => (
  <table className={styles.table}>
    <thead>
      <tr>
        {columns.map((column) => (
          <th key={String(column.key)}>{column.label}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row) => (
        <tr key={String(row[rowKey])}>
          {columns.map((column) => (
            <td key={String(column.key)}>{String(row[column.key])}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)