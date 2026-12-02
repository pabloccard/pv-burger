interface SectionBadgeProps {
  text: string
}

/** Section badge ("chapeu") displaying a burger icon in #ec3405 and label text. */
export default function SectionBadge({ text }: SectionBadgeProps) {
  return (
    <div className="v2-badge">
      <span className="v2-badge-icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.5 9.2C3.5 5.8 7.1 3.5 12 3.5C16.9 3.5 20.5 5.8 20.5 9.2C20.5 9.64 20.14 10 19.7 10H4.3C3.86 10 3.5 9.64 3.5 9.2Z"
            fill="#ec3405"
          />
          <path
            d="M2.5 13C2.5 12.17 3.17 11.5 4 11.5H20C20.83 11.5 21.5 12.17 21.5 13C21.5 13.83 20.83 14.5 20 14.5H4C3.17 14.5 2.5 13.83 2.5 13Z"
            fill="#ec3405"
          />
          <path
            d="M3.5 16.8C3.5 16.36 3.86 16 4.3 16H19.7C20.14 16 20.5 16.36 20.5 16.8V17.5C20.5 19.16 19.16 20.5 17.5 20.5H6.5C4.84 20.5 3.5 19.16 3.5 17.5V16.8Z"
            fill="#ec3405"
          />
        </svg>
      </span>
      <span className="v2-badge-text">{text}</span>
    </div>
  )
}
