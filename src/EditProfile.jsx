import axios from 'axios'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { BASE_URL } from './utils/constant'
import { addUser } from './utils/userSlice'
import UserCard from './UserCard'

const EditProfile = ({ user }) => {
    const [firstName, setFirstName] = useState(user.firstName)
    const [lastName, setLastName] = useState(user.lastName)
    const [photoUrl, setPhotoUrl] = useState(user.photoUrl)
    const [about, setAbout] = useState(user.about)
    const [age, setAge] = useState(user.age || "")
    const [gender, setGender] = useState(user.gender || "")
    const [skills, setSkills] = useState(user.skills || [])
    const [skillInput, setSkillInput] = useState("")
    const [error, setError] = useState("")
    const [showToast, setShowToast] = useState(false)

    const dispatch = useDispatch()

    const addSkill = () => {
        if(skillInput.trim() && skills.length < 5) {
            setSkills([...skills, skillInput.trim()])
            setSkillInput("")
        }
    }

    const removeSkill = (index) => {
        setSkills(skills.filter((_, i) => i !== index))
    }

    const saveProfile = async () => {
        setError("")
        try {
            const res = await axios.patch(
                BASE_URL + "/profile/edit",
                { firstName, lastName, photoUrl, about, age, gender, skills },
                { withCredentials: true }
            )
            dispatch(addUser(res.data.data))
            setShowToast(true)
            setTimeout(() => setShowToast(false), 3000)
        } catch(err) {
            setError(err?.response?.data || "Something went wrong!")
        }
    }

    return (
        <div className='flex gap-10'>

            {/* Edit Form */}
            <div className="card bg-base-100 w-96 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title justify-center text-2xl mb-4">
                        Edit Profile
                    </h2>

                    <div className="form-control mb-2">
                        <label className="label">
                            <span className="label-text font-semibold">First Name</span>
                        </label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="input input-bordered w-full"
                        />
                    </div>

                    <div className="form-control mb-2">
                        <label className="label">
                            <span className="label-text font-semibold">Last Name</span>
                        </label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="input input-bordered w-full"
                        />
                    </div>

                    <div className="form-control mb-2">
                        <label className="label">
                            <span className="label-text font-semibold">Photo URL</span>
                        </label>
                        <input
                            type="text"
                            value={photoUrl}
                            onChange={(e) => setPhotoUrl(e.target.value)}
                            className="input input-bordered w-full"
                        />
                    </div>

                    <div className="form-control mb-2">
                        <label className="label">
                            <span className="label-text font-semibold">Age</span>
                        </label>
                        <input
                            type="number"
                            value={age}
                            min="18"
                            max="100"
                            onChange={(e) => setAge(e.target.value)}
                            className="input input-bordered w-full"
                        />
                    </div>

                    <div className="form-control mb-2">
                        <label className="label">
                            <span className="label-text font-semibold">Gender</span>
                        </label>
                        <select
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="select select-bordered w-full"
                        >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-control mb-2">
                        <label className="label">
                            <span className="label-text font-semibold">
                                Skills (max 5)
                            </span>
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={skillInput}
                                onChange={(e) => setSkillInput(e.target.value)}
                                placeholder="Add a skill"
                                className="input input-bordered flex-1"
                                onKeyDown={(e) => e.key === "Enter" && addSkill()}
                                disabled={skills.length >= 5}
                            />
                            <button
                                onClick={addSkill}
                                className="btn btn-primary"
                                disabled={skills.length >= 5}
                            >
                                Add
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="badge badge-primary gap-1 cursor-pointer"
                                    onClick={() => removeSkill(index)}
                                >
                                    {skill} ✕
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text font-semibold">About</span>
                        </label>
                        <textarea
                            value={about}
                            onChange={(e) => setAbout(e.target.value)}
                            className="textarea textarea-bordered w-full"
                            rows={3}
                        />
                    </div>

                    {error && (
                        <p className='text-red-500 text-sm mb-2'>{error}</p>
                    )}

                    <button
                        onClick={saveProfile}
                        className="btn btn-primary w-full"
                    >
                        Save Profile
                    </button>
                </div>
            </div>

            {/* Preview Card */}
            <div>
                <h2 className='text-center font-bold mb-4'>Preview</h2>
                <UserCard
                    user={{ firstName, lastName, photoUrl, about, age, gender, skills }}
                    hideButtons={true}
                />
            </div>

            {/* Toast */}
            {showToast && (
                <div className="toast toast-top toast-center">
                    <div className="alert alert-success">
                        <span>Profile saved successfully! ✅</span>
                    </div>
                </div>
            )}
        </div>
    )
}

export default EditProfile