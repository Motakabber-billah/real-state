import { Link, NavLink } from 'react-router-dom';
import { authContext } from '../../AuthProvider/AuthProvider';
import { ToastContainer, toast } from 'react-toastify';
import { useContext, useEffect, useRef, useState } from "react";


const NavBar = () => {
    const { user, userSignOut } = useContext(authContext);
    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);

    // 🔹 Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSignOut = () => {
        userSignOut()
            .then(() => {
                toast.success('You are successfully logged out', {
                    position: "bottom-right",
                    style: {
                        color: 'black',
                        fontSize: '16px',
                    }
                })
            })
            .catch((error) => {
                console.log(error)
            })
    }

    const navLinks = <>
        <div className='flex items-center gap-5 justify-center'>
            <NavLink className=
                {({ isActive }) => `${isActive ? "px-3 py-2 text-base font-medium text-white bg-green-600 rounded-md border border-red-500"
                    : "px-3 py-2 text-base font-medium text-black bg-gray-300 rounded-md border border-black"}`}
                to={'/'}>
                Home
            </NavLink>

            <NavLink className=
                {({ isActive }) => `${isActive ? "px-3 py-2 text-base font-medium text-white bg-green-600 rounded-md border border-red-500"
                    : "px-3 py-2 text-base font-medium text-black bg-gray-300 rounded-md border border-black"}`}
                to={'/blogs'}>
                Blogs
            </NavLink>

            <NavLink className=
                {({ isActive }) => `${isActive ? "px-3 py-2 text-base font-medium text-white bg-green-600 rounded-md border border-red-500"
                    : "px-3 py-2 text-base font-medium text-black bg-gray-300 rounded-md border border-black"}`}
                to={'/contact'}>
                Contact
            </NavLink>

            {
                user
                    ? <div className='flex gap-5'>

                        <div className="relative" ref={menuRef}>
                            {/* Avatar */}
                            <img
                                data-aos="zoom-in"
                                data-aos-duration="1000"
                                src={user?.photoURL}
                                alt="avatar"
                                className="w-10 h-10 rounded-full cursor-pointer border-2 border-green-500"
                                onClick={() => setOpen(!open)}
                            />

                            {/* Dropdown */}
                            {open && (
                                <div 
                                data-aos="fade-left"
                                data-aos-duration= '1000'
                                className="absolute  mt-2 w-72 h-auto bg-white rounded-xl shadow-lg border z-50">
                                    <div className="flex items-center gap-3 p-4 border-b">
                                        <img
                                            src={user.photoURL}
                                            className="w-12 h-12 rounded-full"
                                            alt=""
                                        />
                                        <div>
                                            <p className="font-semibold">{user.displayName}</p>
                                            <p className="text-sm text-gray-500">{user.email}</p>
                                        </div>
                                    </div>

                                    <Link to={'/updateprofile'}>
                                        <button

                                            className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-600 font-medium rounded-xl"
                                        >
                                            Update Profile
                                        </button>
                                    </Link>

                                    <button
                                        onClick={handleSignOut}
                                        className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-600 font-medium rounded-xl"
                                    >
                                        Logout
                                    </button>

                                </div>
                            )}
                        </div>

                    </div>
                    :
                    <div>
                        <NavLink className=
                            {({ isActive }) => `${isActive ? "px-3 py-2 text-base font-medium text-white bg-green-600 rounded-md border border-red-500"
                                : "px-3 py-2 text-base font-medium text-black bg-gray-300 rounded-md border border-black"}`}
                            to={'/login'}>
                            SignIn
                        </NavLink>
                    </div>
            }

            {
                user
                    ? <div className='hidden'>
                        <NavLink className=
                            {({ isActive }) => `${isActive ? "px-3 py-2 text-base font-medium text-white bg-green-600 rounded-md border border-red-500"
                                : "px-3 py-2 text-base font-medium text-black bg-gray-300 rounded-md border border-black"}`}
                            to={'/registration'}>
                            Registration
                        </NavLink>
                    </div>
                    : <div className='block'>
                        <NavLink className=
                            {({ isActive }) => `${isActive ? "px-3 py-2 text-base font-medium text-white bg-green-600 rounded-md border border-red-500"
                                : "px-3 py-2 text-base font-medium text-black bg-gray-300 rounded-md border border-black"}`}
                            to={'/registration'}>
                            Registration
                        </NavLink>
                    </div>
            }

        </div>
    </>



    return (
        <div>
            <div className='mt-5'>
                {navLinks}
            </div>

            <ToastContainer />
        </div>
    );
};

export default NavBar;