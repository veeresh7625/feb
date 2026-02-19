import React from 'react'

const SkeletonLoader = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="space-y-3">
          {/* Movie poster skeleton */}
          <div className="skeleton aspect-[2/3] rounded-lg"></div>
          {/* Movie title skeleton */}
          <div className="skeleton h-4 rounded"></div>
          {/* Movie year skeleton */}
          <div className="skeleton h-3 w-16 rounded"></div>
        </div>
      ))}
    </div>
  )
}

export default SkeletonLoader
