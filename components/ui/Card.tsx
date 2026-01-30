import { HTMLAttributes } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: 'default' | 'elevated'
}

const Card = ({ children, variant = 'default', className = '', ...props }: CardProps) => {
  const baseStyles = 'bg-white rounded-lg'
  
  const variantStyles = {
    default: 'border border-gray-200',
    elevated: 'shadow-md',
  }

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
