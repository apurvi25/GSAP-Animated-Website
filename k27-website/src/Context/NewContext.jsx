import React, { createContext, useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export const NavBarContext = createContext()
export const NavbarColorContext = createContext()

const NewContext = ({ children }) => {
  const [navColor, setNavColor] = useState('white')
  const [navOpen, setNavOpen] = useState(false)

  const locate = useLocation().pathname

  useEffect(() => {
    if (locate === '/projects' || locate === '/agence') {
      setNavColor('black')
    } else {
      setNavColor('white')
    }
  }, [locate])

  return (
    <div>
      <NavBarContext.Provider value={[navOpen, setNavOpen]}>
        <NavbarColorContext.Provider value={[navColor, setNavColor]}>
          {children}
        </NavbarColorContext.Provider>
      </NavBarContext.Provider>
    </div>
  )
}

export default NewContext
