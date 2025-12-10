// import { useState } from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

function Header() {
  return (
   
    <>
     <div>
    {/* <!-- Navbar Start --> */}
    <nav className="navbar navbar-expand-lg bg-white navbar-light shadow-sm px-5 py-3 py-lg-0" id='home'>
        <a className="navbar-brand p-0">
            <h2 className='text-primary'><img src="public/assets/img/jml.jpg" alt="" height="70" width="70"/>&nbsp;JAY MAA AGRO CHEMICALS</h2>
        </a>
<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto py-0 me-n3">
                <HashLink to="/#home" className="nav-item nav-link active">Home</HashLink>
                <HashLink to="/#about" className="nav-item nav-link">About Us</HashLink>
                <HashLink to="/#pg" className="nav-item nav-link">Product Gallery</HashLink>
                <HashLink smooth to="/#footer" className="nav-item nav-link">Contact Us</HashLink>
            </div>
        </div>
    </nav>
</div>
    {/* <!-- Navbar End --> */}
   
    </>
     )
}

export default Header;