// src/Connections.jsx
import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from './utils/constant'
import { useDispatch, useSelector } from 'react-redux'
import { addConnections } from './utils/connectionSlice'
import { Link } from 'react-router-dom'

const Connections = () => {
    const dispatch = useDispatch()
    const connections = useSelector(store => store.connections)

    const getConnections = async () => {
        try {
            const res = await axios.get(BASE_URL + "/user/connections", {
                withCredentials: true
            })
            dispatch(addConnections(res.data.data))
        } catch(err) {
            console.error(err)
        }
    }

    useEffect(() => {
        getConnections()
    }, [])

    if(!connections) return null

    if(connections.length === 0) return (
        <div className='flex justify-center my-10'>
            <h2 className='text-2xl font-bold'>No connections yet! 🎉</h2>
        </div>
    )

    return (
        <div className='max-w-2xl mx-auto my-10 px-4'>
            <h2 className='text-3xl font-bold text-center mb-8'>
                My Connections 🤝
            </h2>
            {connections.map(user => (
                <div key={user._id} 
                    className='flex items-center gap-4 bg-base-300 p-4 rounded-xl shadow mb-4'>
                    <img
                        src={user.photoUrl}
                        alt={user.firstName}
                        className='w-16 h-16 rounded-full object-cover'
                    />
                    <div className='flex-1'>
                        <h3 className='font-bold text-lg'>
                            {user.firstName} {user.lastName}
                        </h3>
                        {user.age && user.gender && (
                            <p className='text-sm opacity-70'>
                                {user.age} yrs • {user.gender}
                            </p>
                        )}
                        <p className='text-sm opacity-70 mt-1'>
                            {user.about}
                        </p>
                        {user.skills?.length > 0 && (
                            <div className='flex flex-wrap gap-1 mt-2'>
                                {user.skills.map((skill, index) => (
                                    <span key={index} className='badge badge-primary badge-sm'>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Connections