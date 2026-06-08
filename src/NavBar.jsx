import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const NavBar = () => {
  const user = useSelector((store) => store.user)

  return (
    <div className="navbar bg-base-300 shadow-sm px-4">
      <div className="flex-1">
        < Link to = "/" className="btn btn-ghost text-xl font-bold">DevTinder 💻</Link>
      </div>

      {user && (
    <div className="flex items-center gap-3">
        <p className="text-sm font-semibold">
            Welcome, {user.firstName}
        </p>
        <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full ring ring-primary ring-offset-2">
                    <img alt="User photo" src={user.photoUrl} />
                </div>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                <li><Link to = "/profile" className="justify-between">Profile<span className="badge badge-primary">New</span></Link></li>
                <li><a>Settings</a></li>
                <li><a className="text-error">Logout</a></li>
            </ul>
        </div>
    </div>
)}
    </div>
  )
}

export default NavBar