import React, { useCallback, useEffect, useState, type ReactNode } from 'react'
import { useWindowSize } from '../../hooks/WindowSize/useWindowSize'
import './ResponsiveTable.css'

export type ResponsiveTableHeader = {
  label: string,
  key: string, // Key in the data objects to map to this header
  transform?: (value: unknown) => React.ReactNode, // Function to transform the data for display - e.g. formatting dates
  sortable?: boolean, // Default to false - not strictly needed for this challenge but a reasonable function for a generic table
  hideInDesktop?: boolean, // Default to false - not strictly needed for this challenge but a reasonable function for a generic table
  hideInMobile?: boolean, // Default to false - not strictly needed for this challenge but a reasonable function for a generic table
  defaultValue?: React.ReactNode, // Value to show if data is missing for this key
  mobilePosition?: 'left' | 'right', // Positioning in mobile view - left or right column
}

// Slight extension for completeness of responsive table - enable sorting based on clicks
export type SortOrder = {
  key: string,
  direction: 'asc' | 'desc',
}

type ResponsiveTableProps = {
  data?: unknown[], // Allow for any object structure - will fail if keys don't match headers
  headers?: ResponsiveTableHeader[],
  sortOrder?: SortOrder[]
}


/**
 * Customisable table which adapts to show a mobile list on smaller screens
 * Takes customisable headers and data as props to populate the table
 * 
 * TODO: Allows default sorting and sorting on header click (for enabled columns)
 */
const ResponsiveTable = ({ data, headers, sortOrder }: ResponsiveTableProps) => {
  const windowSize = useWindowSize()
  const isMobile = windowSize && windowSize.width < 600

  const [currentSortOrder, setCurrentSortOrder] = useState<SortOrder[]>(sortOrder || [])
  const [sortedData, setSortedData] = useState<unknown[] | undefined>(data || [])

  const handleHeaderClick = useCallback((key: string) => {
    setCurrentSortOrder(prevSortOrder => {
      const existingSort = prevSortOrder.find(so => so.key === key)

      if (existingSort) {
        // Toggle direction (ASC -> DESC or DESC -> remove)
        if (existingSort.direction === 'asc') {
          return prevSortOrder.map(so =>
            so.key === key ? { ...so, direction: 'desc' } : so
          )
        } else {
          // Remove sort
          return prevSortOrder.filter(so => so.key !== key)
        }
      } else {
        // Add new sort with asc direction
        return [...prevSortOrder, { key, direction: 'asc' }]
      }
    })
  }, [])


  // Handle sorting (this is a bit extra I felt like adding for completeness)
  useEffect(() => {
    if (!data || currentSortOrder.length === 0) {
      setSortedData(data)
      return
    }

    const dataCopy = [...data]

    dataCopy.sort((a, b) => {
      for (const { key, direction } of currentSortOrder) {
        const aValue = (a as Record<string, unknown>)[key]
        const bValue = (b as Record<string, unknown>)[key]

        let comparison = 0

        // Handle number and string comparisons
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          comparison = aValue - bValue
        } else if (typeof aValue === 'string' && typeof bValue === 'string') {
          comparison = aValue.localeCompare(bValue)
        }

        // If comparison is the same then we need to check the following sort keys
        if (comparison !== 0) {
          return direction === 'asc' ? comparison : -comparison
        }
      }

      return 0
    })

    setSortedData(dataCopy)
  }, [data, currentSortOrder])


  const renderDesktopHeaders = useCallback(() => {
    const sortOrderMap = new Map(currentSortOrder.map((so) => [so.key, so.direction]))
    return headers?.filter((h) => (!h.hideInDesktop))
      .map((header) => (
        <th key={header.key} onClick={() => header.sortable && handleHeaderClick(header.key)}>
          {header.label}
          {sortOrderMap.get(header.key) &&
            <span className='responsive-table-sort-label'>({sortOrderMap.get(header.key)})</span>}
        </th>
      ))
  }, [currentSortOrder, headers, handleHeaderClick])

  const renderDesktopRows = useCallback(() => {
    return sortedData?.map((row, rowIndex) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <tr key={(row as any)?.id ?? rowIndex}>
        {headers?.filter((h) => (!h.hideInDesktop)).map((header) => {
          const cellData = (row as { [key: string]: unknown })[header.key] ?? header.defaultValue
          return (
            <td key={header.key}>
              {header.transform ? header.transform(cellData) : cellData as ReactNode}
            </td>
          )
        })}
      </tr>
    ))
  }, [sortedData, headers])

  const renderMobileRows = useCallback(() => {
    return sortedData?.map((row, rowIndex) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <tr key={(row as any)?.id ?? rowIndex}>
        <td>
          <div className="responsive-table-row-mobile-columns">
            <div>
              {/* Left column values (for this challenge specifically this is the priority icon) */}
              {headers?.filter((h) => (!h.hideInMobile && h.mobilePosition === 'left')).map((header) => (
                <div key={header.key}>
                  {header.transform ? header.transform((row as { [key: string]: unknown })[header.key] ?? header.defaultValue) : ((row as { [key: string]: unknown })[header.key] ?? header.defaultValue) as ReactNode}
                </div>
              ))}
            </div>
            <div>
              {/* Right column values (right column is the default in this case so use != left rather than == right) */}
              {headers?.filter((h) => (!h.hideInMobile && h.mobilePosition !== 'left')).map((header) => {
                const cellData = (row as { [key: string]: unknown })[header.key] ?? header.defaultValue
                return (
                  <div key={header.key}>
                    {header.transform ? header.transform(cellData) : cellData as ReactNode}
                  </div>
                )
              })}
            </div>
          </div>
        </td>
      </tr>
    ))
  }, [sortedData, headers])

  // In a real project we would probably leverage a table component from a component library
  // that handles anywhere from some to most of the functionality here. As well as matching
  // the overall style of the project.
  // For this challenge I am implementing a very basic version myself to avoid just
  // plugging pre-made components together and to demonstrate more clearly my own coding style.
  // (Don't take this as a reflection of my opinion on using component libraries - I use them
  // frequently in real projects!)
  return (
    isMobile ? (
      <table className="responsive-table">
        <tbody className="responsive-table-body-mobile">
          {renderMobileRows()}
        </tbody>
      </table>
    ) : (
      <table className="responsive-table">
        <thead className="responsive-table-header">
          <tr>
            {renderDesktopHeaders()}
          </tr>
        </thead>
        <tbody className="responsive-table-body">
          {renderDesktopRows()}
        </tbody>
      </table>
    )
  )
}

export default ResponsiveTable