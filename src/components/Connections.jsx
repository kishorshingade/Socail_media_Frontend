import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constance'
import { useDispatch, useSelector } from 'react-redux';
import { addConnection } from '../utils/connectionsSlice';

const Connections = () => {

    const dispatch = useDispatch();
    const connections = useSelector((store) => store.connections);

    const fetchConnections = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/user/connections`, {
                withCredentials: true
            });
            dispatch(addConnection(res.data.data));
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        fetchConnections();
    }, []);


    const validConnections = connections?.filter(
        (c) => typeof c === "object" && c._id
    );

  

    if (!validConnections || validConnections.length === 0) {
        return (
            <div className='text-center p-40'>
                <h1>No Connections Found</h1>
            </div>
        );
    }

    return (
        <div className="w-full my-10 flex justify-center">
            <div className="w-full max-w-7xl px-6 ">
                <h1 className="text-center text-2xl font-semibold text-gray-900 mb-10">
                    My Connections
                </h1>

                <div className="flex flex-col flex-wrap justify-center items-center gap-6">
                    {validConnections.map((connection) => (
                        <div
                            key={connection._id}
                            className="w-full sm:w-[48%] md:w-[31%] lg:w-[23%]
                                       flex items-start gap-4 p-5
                                       bg-white shadow-xl rounded-xl"
                        >
                            {/* Profile Image */}
                            <img
                                src={connection.photoUrl}
                                alt="profile"
                                className="w-16 h-16 rounded-full object-cover border shrink-0"
                            />

                            {/* User Details */}
                            <div className="flex flex-col gap-1">
                                <h2 className="text-lg font-semibold text-gray-800 leading-tight">
                                    {connection.firstName} {connection.lastName}
                                </h2>

                                <span className="text-sm text-gray-500">
                                    {connection.age} • {connection.gender}
                                </span>

                                <p className="text-sm text-gray-600 line-clamp-3">
                                    {connection.about}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Connections;
