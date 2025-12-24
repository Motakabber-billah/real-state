import { useContext, useEffect, useRef, useState } from "react";
import { authContext } from "../../AuthProvider/AuthProvider";
import NavBar from "../../Shared/NavBar/NavBar";

const UserProfile = () => {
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

    const handleLogout = () => {
        userSignOut().then(() => setOpen(false));
    };

    return (
        <div>
            <NavBar></NavBar>
            <div className="relative" ref={menuRef}>
                {/* Avatar */}
                <img
                    src={user?.photoURL}
                    alt="avatar"
                    className="w-10 h-10 rounded-full cursor-pointer border-2 border-green-500"
                    onClick={() => setOpen(!open)}
                />

                {/* Dropdown */}
                {open && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border z-50">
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

                        <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-3 hover:bg-red-100 text-red-600 font-medium rounded-b-xl"
                        >
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserProfile;
