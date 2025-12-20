import axios from "axios";
import React, { use } from "react";
import { BASE_URL } from "../utils/constance";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";



const UserCard = ({user}) => {
    const { _id,firstName,lastName,age,gender,about,photoUrl,skills } =  user;

    const dispatch = useDispatch();
   
    const  handleSendRequest = async (status,userId) =>{
      
      try{
         const res = await axios.post(`${BASE_URL}/request/send/${status}/${userId}`,{},{
          withCredentials : true
         });
         dispatch(removeUserFromFeed(userId));
      }catch(err){
        console.log(err)
      }
    }

   

  return (
    <div className="card bg-base-200 w-96 shadow-xl p-5">
      <figure>
        <img src={photoUrl} className=" rounded-xl"/>
      </figure>
      <div className="card-body">
        <h2 className="card-title">{firstName + " " + lastName}</h2>
        <p>{age + " " + gender}</p>
        <p> {about}</p>
        <div className="card-actions justify-between mt-3">
        <button className="btn btn-error" onClick={() => handleSendRequest("ignore",_id)}>Ignore</button>
        <button className="btn btn-primary" onClick={() => handleSendRequest("interested",_id)}>Send Request</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
