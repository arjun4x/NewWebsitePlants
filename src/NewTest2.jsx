import React, { useState } from 'react'
import testContext from './newTest'
const NewTest2 = ({children}) => {
const [newState,setNewState] = useState(false);


  return (
<testContext.Provider value={{newState,setNewState}}>
    {children}
</testContext.Provider>
  )
}

export default NewTest2