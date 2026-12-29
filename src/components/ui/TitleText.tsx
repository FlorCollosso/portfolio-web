// Texto de un título. La parte destacada (color y cursiva) se marca con asteriscos en el dato,
// p. ej. "El *archivo*". Puede ir en cualquier lugar y repetirse: "*Montserrat* y *Open Sans*".
export function TitleText({ text, emClassName = 'text-rose-deep' }: { text: string; emClassName?: string }) {
  return text.split(/\*(.+?)\*/).map((part, i) =>
    i % 2 ? (
      <em key={i} className={emClassName}>
        {part}
      </em>
    ) : (
      part
    ),
  )
}
