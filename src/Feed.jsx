import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import UserCard from "./UserCard"
import { BASE_URL } from "./utils/constant"
import { addFeed } from "./utils/feedSlice"

const Feed = () => {
  const dispatch = useDispatch()
  const feed = useSelector(store => store.feed)

  const getFeed = async () => {
      try {
        if(feed && feed.length > 0) return
          const res = await axios.get(BASE_URL + "/user/feed", {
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

  if(!feed) return null

  if(feed.length === 0) return (
      <div className='flex justify-center my-10'>
          <h2 className='text-2xl font-bold'>No more users to show! 🎉</h2>
      </div>
  )

  return (
      <div className='flex justify-center my-4'>
          <UserCard user={feed[0]}/> {/* show one user at a time  */}
      </div>
  )
}
export default Feed