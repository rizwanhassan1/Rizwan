import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className= 'flex bg-green-500 text-blue p-4 justify-between'>
        <Link href="/">Home</Link>
        <Link href="about/">About US</Link>
        <Link href="contact/">Contact US</Link>
    </div>
  )
}

export default Navbar