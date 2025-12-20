import axios from 'axios';
import React, { useState } from 'react'
import { BASE_URL } from '../utils/constance';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';

const SignUp = () => {
    
    const [emailId, setEmailId] = useState("");
    const [password, setPassword] = useState("");
    const [firstName ,setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [about, setAbout] = useState("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [skills, setSkills] = useState("");

    const dispatch = useDispatch();

    const handleSignUp = async () =>{
      try{
        const res = await axios.post(`${BASE_URL}/signup`,{
          emailId,
          password,
          firstName,
          lastName,
          age,
          gender,
          about,
          photoUrl,
          skills
        },{
          withCredentials : true
        })
        dispatch(addUser(res.data));
      }catch(err){
        console.log(err)
      }
    }

  return (
    <div className="flex items-center justify-center p-21">
    <div className="card card-border bg-base-100 w-96 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">SignUp</h2>

        <div>
        <input
            type="text"
            placeholder="Email"
            value={emailId}
            className="input input-primary mt-5"
            onChange={(e) => setEmailId(e.target.value)}
          />
           <input
            type="text"
            placeholder="Password"
            value={password}
            className="input input-primary mt-5"
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="text"
            placeholder="FirstName"
            value={firstName}
            className="input input-primary mt-5"
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="LastName"
            className="input input-primary  mt-5"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Age"
            className="input input-primary  mt-5"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <select
            name=""
            className="input input-primary  mt-5"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Select The Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            placeholder="About"
            className="input input-primary  mt-5"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
          <input
            type="text"
            placeholder="Age"
            className="input input-primary  mt-5"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <input
            type="text"
            placeholder="PhotoUrl"
            className="input input-primary  mt-5"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />
           <input
            type="text"
            placeholder="Skills"
            className="input input-primary  mt-5"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
        </div>

        <div className="card-actions justify-center m-4">
          <button className="btn btn-primary" onClick={handleSignUp}>SignUp</button>
        </div>
      </div>
    </div>
  </div>
  )
}

export default SignUp