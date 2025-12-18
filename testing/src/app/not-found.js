import React from 'react'

async function notfound () {
  await new Promise((p)=>setTimeout(p,3000))
  
  return (
    <div>notfound mara ha </div>
  )
}

export default notfound 