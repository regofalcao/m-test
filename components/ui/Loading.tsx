type LoadingProps = {
  size?: 'sm' | 'md' | 'lg'
  text?: string
  fullScreen?: boolean
}

const Loading = ({
  size = 'md',
  text,
  fullScreen = false,
}: LoadingProps) => {
  const sizeStyles = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  }

  const spinner = (
    <svg
      className={`animate-spin text-[#0587FF] ${sizeStyles[size]}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )

  if (fullScreen) {
    return (
      <div
        className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-75 z-50 transition-opacity duration-200"
        role="status"
        aria-live="polite"
        aria-label={text || 'Carregando'}
      >
        <div className="flex flex-col items-center gap-4">
          {spinner}
          {text && <p className="text-gray-600 animate-pulse">{text}</p>}
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex flex-col items-center justify-center gap-2 py-8"
      role="status"
      aria-live="polite"
      aria-label={text || 'Carregando'}
    >
      {spinner}
      {text && <p className="text-gray-600 text-sm animate-pulse">{text}</p>}
    </div>
  )
}

export default Loading
