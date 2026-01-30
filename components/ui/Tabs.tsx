'use client'

import { HTMLAttributes } from 'react'

type TabItem = {
  id: string
  label: string
  count?: number
  icon?: React.ReactNode
}

type TabsProps = HTMLAttributes<HTMLDivElement> & {
  items: TabItem[]
  activeTab: string
  onTabChange: (tabId: string) => void
}

const Tabs = ({
  items,
  activeTab,
  onTabChange,
  className = '',
  ...props
}: TabsProps) => {
  return (
    <div className={`border-b border-gray-200 ${className}`} {...props}>
      <nav className="flex justify-between sm:justify-start space-x-4 sm:space-x-8 min-w-max" aria-label="Tabs">
        {items.map((item) => {
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${item.id}`}
              id={`tab-${item.id}`}
              className={`
                py-4 px-1 sm:px-1 border-b-2 text-sm transition-colors
                flex items-center gap-2 flex-1 sm:flex-none justify-center
                focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2
                ${
                  isActive
                    ? 'border-[#DC2626] font-bold text-gray-900'
                    : 'border-transparent font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {item.icon && <span className="shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span
                  className={`
                    py-0.5 px-2 rounded-full text-xs font-bold
                    ${
                      isActive
                        ? 'bg-gray-100 text-gray-900'
                        : 'bg-gray-100 text-gray-600 font-medium'
                    }
                  `}
                >
                  {item.count}
                </span>
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default Tabs
