// UserCard.jsx — add handler
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { removeFeed } from './utils/feedSlice' 
import { BASE_URL } from './utils/constant'

const UserCard = ({ user, hideButtons = false }) => {
    const { _id, firstName, lastName, photoUrl, about, age, gender, skills } = user;
    const dispatch = useDispatch()
    const feed = useSelector(store => store.feed)

    const handleRequest = async (status, userId) => {
        try {
            await axios.post(
                BASE_URL + "/request/send/" + status + "/" + userId,
                {},
                { withCredentials: true }
            )
            // remove this user from feed ✅
            dispatch(removeFeed(userId))
        } catch(err) {
            console.error(err)
        }
    }

    return (
        <div className="card bg-base-100 w-96 shadow-xl">
            <figure>
                <img src={photoUrl} alt={firstName} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">
                    {firstName} {lastName}
                </h2>
                {(age || gender) && (
                    <p className="text-sm opacity-70">
                        {age && `${age} yrs`} {gender && `• ${gender}`}
                    </p>
                )}
                <p>{about}</p>
                {skills?.length > 0 && (
                    <div className='flex flex-wrap gap-2 my-2'>
                        {skills.map((skill, index) => (
                            <span key={index} className='badge badge-primary'>
                                {skill}
                            </span>
                        ))}
                    </div>
                )}

                {!hideButtons && (
                    <div className="card-actions justify-center gap-4 mt-4">
                        <button
                            className="btn btn-error"
                            onClick={() => handleRequest("ignored", _id)}
                        >
                            ✗ Ignore
                        </button>
                        <button
                            className="btn btn-success"
                            onClick={() => handleRequest("interested", _id)}
                        >
                            ✓ Interested
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
export default UserCard