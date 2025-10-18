import React from 'react'

// Chess Piece Components with SVG Icons
export const King = ({ className = "", animation = "" }) => (
  <svg 
    className={`chess-piece ${className} ${animation}`} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C15.1 7 16 7.9 16 9V11H18V13H16V15H18V17H16V19C16 20.1 15.1 21 14 21H10C8.9 21 8 20.1 8 19V17H6V15H8V13H6V11H8V9C8 7.9 8.9 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2M12 4C11.45 4 11 4.45 11 5S11.45 6 12 6 13 5.55 13 5 12.55 4 12 4Z" />
  </svg>
)

export const Queen = ({ className = "", animation = "" }) => (
  <svg 
    className={`chess-piece ${className} ${animation}`} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9 2C7.9 2 7 2.9 7 4C7 4.74 7.4 5.39 8 5.73V7H6C4.9 7 4 7.9 4 9V11H2V13H4V15H2V17H4V19C4 20.1 4.9 21 6 21H18C19.1 21 20 20.1 20 19V17H22V15H20V13H22V11H20V9C20 7.9 19.1 7 18 7H16V5.73C16.6 5.39 17 4.74 17 4C17 2.9 16.1 2 15 2H9M9 4H15C15.55 4 16 4.45 16 5S15.55 6 15 6H9C8.45 6 8 5.55 8 5S8.45 4 9 4M6 9H18V19H6V9M8 11V17H10V11H8M12 11V17H14V11H12M16 11V17H18V11H16Z" />
  </svg>
)

export const Rook = ({ className = "", animation = "" }) => (
  <svg 
    className={`chess-piece ${className} ${animation}`} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M5 2H19C20.1 2 21 2.9 21 4V6C21 7.1 20.1 8 19 8H18V10H20V12H18V14H20V16H18V18C18 19.1 17.1 20 16 20H8C6.9 20 6 19.1 6 18V16H4V14H6V12H4V10H6V8H5C3.9 8 3 7.1 3 6V4C3 2.9 3.9 2 5 2M5 4V6H19V4H5M8 8V18H16V8H8M10 10H14V12H10V10M10 14H14V16H10V14Z" />
  </svg>
)

export const Bishop = ({ className = "", animation = "" }) => (
  <svg 
    className={`chess-piece ${className} ${animation}`} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19 2H5C3.9 2 3 2.9 3 4V6C3 7.1 3.9 8 5 8H6V10H4V12H6V14H4V16H6V18C6 19.1 6.9 20 8 20H16C17.1 20 18 19.1 18 18V16H20V14H18V12H20V10H18V8H19C20.1 8 21 7.1 21 6V4C21 2.9 20.1 2 19 2M19 4V6H5V4H19M8 8V18H16V8H8M10 10H14V12H10V10M10 14H14V16H10V14Z" />
  </svg>
)

export const Knight = ({ className = "", animation = "" }) => (
  <svg 
    className={`chess-piece ${className} ${animation}`} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19 2H5C3.9 2 3 2.9 3 4V6C3 7.1 3.9 8 5 8H6V10H4V12H6V14H4V16H6V18C6 19.1 6.9 20 8 20H16C17.1 20 18 19.1 18 18V16H20V14H18V12H20V10H18V8H19C20.1 8 21 7.1 21 6V4C21 2.9 20.1 2 19 2M19 4V6H5V4H19M8 8V18H16V8H8M10 10H14V12H10V10M10 14H14V16H10V14Z" />
  </svg>
)

export const Pawn = ({ className = "", animation = "" }) => (
  <svg 
    className={`chess-piece ${className} ${animation}`} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C15.1 7 16 7.9 16 9V11H18V13H16V15H18V17H16V19C16 20.1 15.1 21 14 21H10C8.9 21 8 20.1 8 19V17H6V15H8V13H6V11H8V9C8 7.9 8.9 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2M12 4C11.45 4 11 4.45 11 5S11.45 6 12 6 13 5.55 13 5 12.55 4 12 4Z" />
  </svg>
)

// Chess Board Component
export const ChessBoard = ({ className = "", size = "w-64 h-64" }) => (
  <div className={`chess-board ${className} ${size} bg-chess-light`}>
    <div className="w-full h-full bg-chessboard opacity-80"></div>
  </div>
)

// Animated Chess Piece Container
export const AnimatedChessPiece = ({ piece, className = "", animation = "chess-move", color = "text-primary-600" }) => {
  const PieceComponent = piece
  
  return (
    <div className={`chess-piece-container ${className}`}>
      <PieceComponent 
        className={`w-12 h-12 ${color} ${animation}`}
        animation={animation}
      />
    </div>
  )
}

// Chess Community Circle Component
export const ChessCommunityCircle = ({ className = "" }) => (
  <div className={`chess-community-circle ${className} relative w-32 h-32`}>
    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-chess-light to-chess-dark opacity-20"></div>
    <div className="absolute inset-2 rounded-full bg-chessboard-small opacity-60"></div>
    
    {/* Chess pieces arranged in circle */}
    <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
      <King className="w-6 h-6 text-primary-700 chess-bounce" />
    </div>
    <div className="absolute top-6 right-4">
      <Queen className="w-5 h-5 text-accent-600 chess-move" />
    </div>
    <div className="absolute top-1/2 right-2 transform -translate-y-1/2">
      <Rook className="w-5 h-5 text-secondary-600 chess-rotate" />
    </div>
    <div className="absolute bottom-6 right-4">
      <Bishop className="w-5 h-5 text-primary-600 chess-bounce" />
    </div>
    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
      <Knight className="w-6 h-6 text-accent-500 chess-move" />
    </div>
    <div className="absolute bottom-6 left-4">
      <Pawn className="w-4 h-4 text-secondary-500 chess-bounce" />
    </div>
    <div className="absolute top-1/2 left-2 transform -translate-y-1/2">
      <Pawn className="w-4 h-4 text-primary-500 chess-move" />
    </div>
    <div className="absolute top-6 left-4">
      <Pawn className="w-4 h-4 text-accent-400 chess-bounce" />
    </div>
  </div>
)
