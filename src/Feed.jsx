// src/Feed.jsx
import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from './utils/constant'
import { useDispatch, useSelector } from 'react-redux'
import { addFeed } from './utils/feedSlice'

const Feed = () => {
    const dispatch = useDispatch()
    const feed = useSelector(store => store.feed)

    const getFeed = async () => {
        try {
            const res = await axios.get(BASE_URL + "/feed", {
                withCredentials: true
            })
            dispatch(addFeed(res.data.data))
        } catch(err) {
            console.error(err)
        }
    }

    useEffect(() => {
        getFeed()
    }, [])

    return (
        <div className='flex justify-center my-10'>
            {feed && feed.map(user => (
                <div key={user._id} className="card bg-base-100 w-96 shadow-xl">
                    <figure>
                        <img src={user.photoUrl} alt={user.firstName} />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">
                            {user.firstName} {user.lastName}
                        </h2>
                        <p>{user.about}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Feed