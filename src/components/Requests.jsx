import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constance'
import { useDispatch, useSelector } from 'react-redux'
import { addRequest, removeRequest } from '../utils/requestSlice'

const Requests = () => {

  const dispatch = useDispatch();
  const requests = useSelector((store)=>{
    return store.request
  });

  
   
  const reviewRequest = async (status,_id) =>{
    try{
      const res = await axios.post(`${BASE_URL}/request/review/${status}/${_id}`,{},{
        withCredentials : true
      })
      dispatch(removeRequest(_id));

    }catch(err){
      console.log(err)
    }
  }

  const getRequests = async () =>{
    try{
      const res = await axios.get(`${BASE_URL}/user/requests/received`,{
        withCredentials : true
      });

      dispatch(addRequest(res.data.data));

    }catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    getRequests();
  },[]);


  if(!requests) return;
  if(requests.length === 0){
    return <div className='text-center p-40'>
    <h1>No Rquests Found</h1>
</div>
  }

  return (
    <div className="w-full flex justify-center py-10">
      <div className="w-full max-w-5xl px-4">
  
        <h1 className="text-center text-2xl font-bold text-gray-900 mb-8">
          My Requests
        </h1>
  
        <div className="flex flex-col gap-4">
  
          {requests.map((request) => (
            <div
              key={request._id}
              className="w-full flex flex-col sm:flex-row sm:items-center 
                         gap-4 p-4 bg-white shadow-2xl rounded-lg"
            >
            
              <div className="flex justify-center sm:block">
                <img
                  src={request.fromUserId.photoUrl}
                  alt="profile"
                  className="w-16 h-16 rounded-full object-cover border border-gray-300"
                />
              </div>
  
            
              <div className="flex flex-col flex-1 text-center sm:text-left">
                <h2 className="text-lg font-semibold text-gray-800">
                  {request.fromUserId.firstName} {request.fromUserId.lastName}
                </h2>
  
                <span className="text-sm text-gray-500">
                  {request.fromUserId.age} • {request.fromUserId.gender}
                </span>
  
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                  {request.fromUserId.about}
                </p>
              </div>
  
            
              <div className="flex justify-between sm:flex-col gap-2 sm:gap-3 w-full sm:w-auto">
                <button
                  className="flex-1 sm:flex-none btn-sm btn btn-primary"
                  onClick={()=> reviewRequest("accepeted",request._id)}
                >
                  Accept
                </button>
  
                <button
                  className="flex-1 sm:flex-none btn btn-sm btn-error"
                  onClick={()=> reviewRequest("rejected",request._id)}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
  
        </div>
  
      </div>
    </div>
  );
  
  
}

export default Requests