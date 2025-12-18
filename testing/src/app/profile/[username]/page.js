import React from 'react'

async function page({params}) {
   const {username} =await params

   
   
  return (
    <div>Welcome  {username}</div>
  )
}

export default page