import React, { useState } from "react";
import UserCard from "./UserCard";

import axios from "axios";
import { BASE_URL } from "../utils/constance";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({user}) => {
   
    
  const [firstName, setFirstName] = useState(user.data.firstName);
  const [lastName, setLastName] = useState(user.data.lastName);
  const [age, setAge] = useState(user.data.age);
  const [gender, setGender] = useState(user.data.gender);
  const [about, setAbout] = useState(user.data.about);
  const [photoUrl, setPhotoUrl] = useState(user.data.photoUrl);
  const [skills, setSkills] = useState(user.data.skills);
  const [error, setError] = useState("");

  const dispatch = useDispatch();

  const saveProfile = async () =>{
    try{
        const res = await axios.patch(`${BASE_URL}/profile/edit`,{
            firstName,
            lastName,
            age,
            gender,
            about,
            photoUrl,
            skills
        },{
            withCredentials : true
        });

        dispatch(addUser(res.data.data))

    }catch(err){
        setError(err?.data?.response || "Something Went Wrong")
        console.log(err)
    }
  }

  return (
    <div className="flex flex-col md:flex-row items-start justify-center gap-10 p-6 md:p-12 bg-gray-50 min-h-screen">
  
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-3">
          
          <img
            src={photoUrl}
            alt="profile"
            className="w-32 h-32 rounded-full object-cover border shadow"
          />
  
          <h2 className="text-xl font-bold text-gray-800">
            {firstName} {lastName}
          </h2>
  
          <p className="text-gray-500 text-sm">
            {age} • {gender || "Not specified"}
          </p>
  
          <p className="text-center text-gray-600 text-sm">
            {about || "No bio added yet."}
          </p>
  
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">
            {skills || "No skills added"}
          </span>
  
        </div>
      </div>
  
      <div className="w-full max-w-lg">
        <div className="card bg-base-100 shadow-lg">
          <div className="card-body">
  
            <h2 className="card-title text-center md:text-left">
              Edit Profile
            </h2>
  
            <div className="flex flex-col gap-4 mt-4">
  
              <input
                type="text"
                placeholder="Photo URL"
                className="input input-primary w-full"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
              />
  
              <input
                type="text"
                placeholder="First Name"
                className="input input-primary w-full"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
  
              <input
                type="text"
                placeholder="Last Name"
                className="input input-primary w-full"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
  
              <input
                type="number"
                placeholder="Age"
                className="input input-primary w-full"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
  
              <select
                className="select select-primary w-full"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
  
              <input
                type="text"
                placeholder="About"
                className="input input-primary w-full"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
              />
  
              <input
                type="text"
                placeholder="Skills"
                className="input input-primary w-full"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
              />
  
            </div>
  
            <div className="card-actions justify-center mt-6">
              <button
                className="btn btn-primary w-full md:w-auto"
                onClick={saveProfile}
              >
                Save Profile
              </button>
            </div>
  
          </div>
        </div>
      </div>
  
    </div>
  );
  
  
  
};

export default EditProfile;
