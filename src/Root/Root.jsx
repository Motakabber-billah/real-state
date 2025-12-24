import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AOS from "aos";
import "aos/dist/aos.css";

const Root = () => {
    const location = useLocation();

    useEffect(() => {
        AOS.init(() => {
            duration: 800
            once: true
            easing: 'ease-in-out'
        });
    }, [])

    useEffect(() => {
        AOS.refresh();
    }, [location.pathname]);

    return (
        <div className='max-w-6xl mx-auto'>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;