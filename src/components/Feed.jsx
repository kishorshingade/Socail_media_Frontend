import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constance'
import { useDispatch, useSelector } from 'react-redux'
import { addFeed } from '../utils/feedSlice'
import UserCard from './UserCard'

export const Feed = () => {

  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);

  const getFeed = async () => {
    // feed is null or empty → fetch again
    if (feed && feed.length > 0) return;

    try {
      const res = await axios.get(`${BASE_URL}/feed`, {
        withCredentials: true
      })
      dispatch(addFeed(res.data))

    } catch (err) {
      console.log("Feed API error:", err);
    }
  }

  useEffect(() => {
    getFeed();
  }, []);

  if (feed === null) {
    return (
      <div className="text-center p-10">
        Loading...
      </div>
    )
  }


  if (Array.isArray(feed) && feed.length === 0) {
    return (
      <div className="text-center p-40">
        No Profiles found 
      </div>
    )
  }

 
  return (
    <div className='flex justify-center p-10'>
      <UserCard user={feed[0]} />
    </div>
  )
}
