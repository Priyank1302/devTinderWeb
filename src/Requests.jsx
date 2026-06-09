// src/Requests.jsx
import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from './utils/constant'
import { useDispatch, useSelector } from 'react-redux'
import { addRequests } from './utils/requestSlice'

const Requests = () => {
    const dispatch = useDispatch()
    const requests = useSelector(store => store.requests)

    const getRequests = async () => {
        try {
            const res = await axios.get(BASE_URL + "/user/requests/received", {
                withCredentials: true
            })
            dispatch(addRequests(res.data.data))
        } catch(err) {
            console.error(err)
        }
    }

    const reviewRequest = async (status, requestId) => {
        try {
            await axios.post(
                BASE_URL + "/request/review/" + status + "/" + requestId,
                {},
                { withCredentials: true }
            )
            // remove from list after action
            dispatch(addRequests(requests.filter(r => r._id !== requestId)))
        } catch(err) {
            console.error(err)
        }
    }

    useEffect(() => {
        getRequests()
    }, [])

    if(!requests) return null

    if(requests.length === 0) return (
        <div className='flex justify-center my-10'>
            <h2 className='text-2xl font-bold'>No pending requests! 🎉</h2>
        </div>
    )

    return (
        <div className='max-w-2xl mx-auto my-10 px-4'>
            <h2 className='text-3xl font-bold text-center mb-8'>
                Connection Requests 🔔
            </h2>
            {requests.map(request => (
                <div key={request._id}
                    className='flex items-center gap-4 bg-base-100 p-4 rounded-xl shadow mb-4'>
                    <img
                        src={request.senderId.photoUrl}
                        alt={request.senderId.firstName}
                        className='w-16 h-16 rounded-full object-cover'
                    />
                    <div className='flex-1'>
                        <h3 className='font-bold text-lg'>
                            {request.senderId.firstName} {request.senderId.lastName}
                        </h3>
                        {request.senderId.age && request.senderId.gender && (
                            <p className='text-sm opacity-70'>
                                {request.senderId.age} yrs • {request.senderId.gender}
                            </p>
                        )}
                        <p className='text-sm opacity-70 mt-1'>
                            {request.senderId.about}
                        </p>
                        {request.senderId.skills?.length > 0 && (
                            <div className='flex flex-wrap gap-1 mt-2'>
                                {request.senderId.skills.map((skill, index) => (
                                    <span key={index} className='badge badge-primary badge-sm'>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className='flex flex-col gap-2'>
                        <button
                            onClick={() => reviewRequest("accepted", request._id)}
                            className='btn btn-success btn-sm'
                        >
                            ✓ Accept
                        </button>
                        <button
                            onClick={() => reviewRequest("rejected", request._id)}
                            className='btn btn-error btn-sm'
                        >
                            ✗ Reject
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Requests