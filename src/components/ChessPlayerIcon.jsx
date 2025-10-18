import React from 'react'

// Chess Player Avatar Component
export const ChessPlayerIcon = ({ 
  playerType = 'king', 
  className = "", 
  size = 'md',
  rating = null,
  name = null,
  isOnline = false 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  }

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-10 w-10'
  }

  const getPlayerIcon = () => {
    switch (playerType.toLowerCase()) {
      case 'king':
        return (
          <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C15.1 7 16 7.9 16 9V11H18V13H16V15H18V17H16V19C16 20.1 15.1 21 14 21H10C8.9 21 8 20.1 8 19V17H6V15H8V13H6V11H8V9C8 7.9 8.9 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2M12 4C11.45 4 11 4.45 11 5S11.45 6 12 6 13 5.55 13 5 12.55 4 12 4Z" />
          </svg>
        )
      case 'queen':
        return (
          <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 2C7.9 2 7 2.9 7 4C7 4.74 7.4 5.39 8 5.73V7H6C4.9 7 4 7.9 4 9V11H2V13H4V15H2V17H4V19C4 20.1 4.9 21 6 21H18C19.1 21 20 20.1 20 19V17H22V15H20V13H22V11H20V9C20 7.9 19.1 7 18 7H16V5.73C16.6 5.39 17 4.74 17 4C17 2.9 16.1 2 15 2H9M9 4H15C15.55 4 16 4.45 16 5S15.55 6 15 6H9C8.45 6 8 5.55 8 5S8.45 4 9 4M6 9H18V19H6V9M8 11V17H10V11H8M12 11V17H14V11H12M16 11V17H18V11H16Z" />
          </svg>
        )
      case 'rook':
        return (
          <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="currentColor">
            <path d="M5 2H19C20.1 2 21 2.9 21 4V6C21 7.1 20.1 8 19 8H18V10H20V12H18V14H20V16H18V18C18 19.1 17.1 20 16 20H8C6.9 20 6 19.1 6 18V16H4V14H6V12H4V10H6V8H5C3.9 8 3 7.1 3 6V4C3 2.9 3.9 2 5 2M5 4V6H19V4H5M8 8V18H16V8H8M10 10H14V12H10V10M10 14H14V16H10V14Z" />
          </svg>
        )
      case 'bishop':
        return (
          <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 2H5C3.9 2 3 2.9 3 4V6C3 7.1 3.9 8 5 8H6V10H4V12H6V14H4V16H6V18C6 19.1 6.9 20 8 20H16C17.1 20 18 19.1 18 18V16H20V14H18V12H20V10H18V8H19C20.1 8 21 7.1 21 6V4C21 2.9 20.1 2 19 2M19 4V6H5V4H19M8 8V18H16V8H8M10 10H14V12H10V10M10 14H14V16H10V14Z" />
          </svg>
        )
      case 'knight':
        return (
          <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 2H5C3.9 2 3 2.9 3 4V6C3 7.1 3.9 8 5 8H6V10H4V12H6V14H4V16H6V18C6 19.1 6.9 20 8 20H16C17.1 20 18 19.1 18 18V16H20V14H18V12H20V10H18V8H19C20.1 8 21 7.1 21 6V4C21 2.9 20.1 2 19 2M19 4V6H5V4H19M8 8V18H16V8H8M10 10H14V12H10V10M10 14H14V16H10V14Z" />
          </svg>
        )
      case 'pawn':
        return (
          <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C15.1 7 16 7.9 16 9V11H18V13H16V15H18V17H16V19C16 20.1 15.1 21 14 21H10C8.9 21 8 20.1 8 19V17H6V15H8V13H6V11H8V9C8 7.9 8.9 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2M12 4C11.45 4 11 4.45 11 5S11.45 6 12 6 13 5.55 13 5 12.55 4 12 4Z" />
          </svg>
        )
      default:
        return (
          <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C15.1 7 16 7.9 16 9V11H18V13H16V15H18V17H16V19C16 20.1 15.1 21 14 21H10C8.9 21 8 20.1 8 19V17H6V15H8V13H6V11H8V9C8 7.9 8.9 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2M12 4C11.45 4 11 4.45 11 5S11.45 6 12 6 13 5.55 13 5 12.55 4 12 4Z" />
          </svg>
        )
    }
  }

  const getPlayerColor = () => {
    switch (playerType.toLowerCase()) {
      case 'king':
        return 'text-accent-600'
      case 'queen':
        return 'text-secondary-600'
      case 'rook':
        return 'text-primary-600'
      case 'bishop':
        return 'text-accent-500'
      case 'knight':
        return 'text-secondary-500'
      case 'pawn':
        return 'text-primary-500'
      default:
        return 'text-primary-600'
    }
  }

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {/* Player Avatar Circle */}
      <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg border-2 border-gray-200 hover:border-accent-300 transition-all duration-300 group`}>
        {getPlayerIcon()}
        
        {/* Online Status Indicator */}
        {isOnline && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
        )}
        
        {/* Rating Badge */}
        {rating && (
          <div className="absolute -bottom-1 -right-1 bg-accent-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full border border-white">
            {rating}
          </div>
        )}
      </div>
      
      {/* Player Name */}
      {name && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700 whitespace-nowrap">
          {name}
        </div>
      )}
    </div>
  )
}

// Chess Player Card Component
export const ChessPlayerCard = ({ 
  player = {},
  className = "",
  onClick = null 
}) => {
  const {
    name = "Chess Player",
    type = "king",
    rating = 1200,
    title = "Chess Enthusiast",
    isOnline = false,
    achievements = [],
    story = "A passionate chess player..."
  } = player

  return (
    <div 
      className={`player-card group cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className="flex items-center space-x-4 mb-4">
        <ChessPlayerIcon 
          playerType={type}
          size="lg"
          rating={rating}
          isOnline={isOnline}
        />
        <div>
          <h3 className="text-xl font-bold text-primary-900">{name}</h3>
          <p className="text-primary-600">{title}</p>
          {isOnline && (
            <span className="text-xs text-green-600 font-medium">● Online</span>
          )}
        </div>
      </div>
      
      <p className="text-primary-700 mb-4">{story}</p>
      
      {achievements.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {achievements.map((achievement, index) => (
            <span 
              key={index}
              className="text-xs bg-accent-100 text-accent-700 px-2 py-1 rounded-full"
            >
              {achievement}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default ChessPlayerIcon
