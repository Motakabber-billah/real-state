import { Link } from "react-router-dom";
import NavBar from "../../Shared/NavBar/NavBar";
import { ToastContainer, toast } from 'react-toastify';
import { useContext, useState } from "react";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { authContext } from "../../AuthProvider/AuthProvider";
import { updateProfile } from "firebase/auth";

const Registration = () => {
    const { createUser } = useContext(authContext);
    const [showPassword, setShowPassword] = useState(false);

    const handleRegistration = (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const getName = form.get('name');
        const getPhotoUrl = form.get('url');
        const getEmail = form.get('email');
        const getPassword = form.get('password');
        console.log(getName, getPhotoUrl, getEmail, getPassword);

        if (!getName) {
            return toast.warn('Please Input Your Name.', {
                position: "bottom-right",
                style: {
                    color: 'black',
                    fontSize: '16px',
                }
            })
        }

        if (!getPhotoUrl) {
            return toast.warn('Please Input Your Photo URL.', {
                position: "bottom-right",
                style: {
                    color: 'black',
                    fontSize: '16px',
                }
            })
        }

        if (!getEmail) {
            return toast.warn('Please Input Your Email.', {
                position: "bottom-right",
                style: {
                    color: 'black',
                    fontSize: '16px',
                }
            })
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(getEmail)) {
            return toast.warn('Please Input a Valid Email.', {
                position: "bottom-right",
                style: {
                    color: 'black',
                    fontSize: '16px',
                }
            })
        }

        if (!getPassword) {
            return toast.warn('Please Input a Password.', {
                position: "bottom-right",
                style: {
                    color: 'black',
                    fontSize: '16px',
                }
            })
        }
        else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(getPassword)) {
            return toast.warn('Password Must be eight characters, 1 uppercase, 1 lowercase, 1 number, 1 special character', {
                position: "bottom-right",
                style: {
                    color: 'black',
                    fontSize: '16px',
                }
            })
        }

        createUser(getEmail, getPassword)
            .then((result) => {
                return updateProfile(result.user, {
                    displayName: getName,
                    photoURL: getPhotoUrl,
                })
            })
            .then(() => {
                toast.success('Your registration was successful', {
                    position: "bottom-right",
                    style: {
                        color: 'black',
                        fontSize: '16px',
                    }
                })
            })
            // .then((result)=>{
            //     console.log(result.user);

            // })
            .catch((error) => {
                console.log(error);
            })

    }
    return (
        <div>
            <NavBar></NavBar>
            <div className="mt-10">
                <div
                    data-aos='fade-right'
                    data-aos-duration='1000'
                    className="border border-gray-300 max-w-2xl mx-auto bg-gray-50 backdrop-blur-sm rounded-xl shadow-xl">
                    <h2 className="text-black text-2xl text-center font-semibold mb-5 mt-5">Register YourSelf</h2>
                    <form onSubmit={handleRegistration} className="px-40">
                        <div className="flex flex-col">
                            <label className="text-black text-base font-semibold mb-2" htmlFor="name">Name</label>
                            <input className="w-96 border border-violet-700 rounded-lg px-2 py-1 mb-5 hover:border-primary-focus" type="text" name="name" id="name" />
                        </div>

                        <div className="flex flex-col">
                            <label className="text-black text-base font-semibold mb-2" htmlFor="email">Email</label>
                            <input className="w-96 border border-violet-700 rounded-lg px-2 py-1 mb-5 hover:border-primary-focus" type="email" name="email" id="email" />
                        </div>

                        <div className="flex flex-col">
                            <label className="text-black text-base font-semibold mb-2" htmlFor="url">Photo URL</label>
                            <input className="w-96 border border-violet-700 rounded-lg px-2 py-1 mb-5 hover:border-primary-focus" type="url" name="url" id="url" />
                        </div>

                        <div className="relative flex flex-col">
                            <label className="text-black text-base font-semibold mb-2" htmlFor="password">Password</label>
                            <input
                                className="w-96 border border-violet-700 rounded-lg px-2 py-1 mb-5 hover:border-primary-focus"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                id="password" />
                            <span onClick={() => { setShowPassword(!showPassword) }} className="absolute left-[350px] top-10">
                                {
                                    showPassword ? <IoMdEyeOff /> : <IoMdEye />
                                }
                            </span>
                        </div>


                        <div>
                            <button className="w-96 border text-white font-semibold border-violet-700 bg-orange-600 rounded-lg px-2 py-1 mb-5">Register</button>
                            {/* <input className="w-96 border text-white font-semibold border-violet-700 bg-orange-600 rounded-lg px-2 py-1 mb-5" type="submit" value="Submit" /> */}
                        </div>
                    </form>
                    <div>
                        <h2 className="text-center mb-5">Already have Account? <span><Link to={'/login'} className="text-base font-semibold text-amber-600">Login</Link></span></h2>
                    </div>
                </div>
            </div>

            <ToastContainer />

        </div>
    );
};

export default Registration;