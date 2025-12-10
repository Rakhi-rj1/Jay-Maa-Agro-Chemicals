import './Footer.css';
import { HashLink as Link } from 'react-router-hash-link';

function Footer() {
    return (
        <>
            {/* <!-- Footer Start --> */}
            <div className="container-fluid footer-bg text-secondary p-5" id='footer'>
        <div className="row g-5"> 
             <center> <h3 className="text-white mb-4">Contact Us</h3></center>
             <div className="col-lg-3 col-md-6">
					<p className="mb-2 text-white"><i className="bi bi-person text-primary me-2"></i>Mr. Singh (Business Manager) <br/></p>
                      <p className="mb-2 text-white">  <i className="bi bi-whatsapp text-primary me-2"></i><a href="https://wa.me/919479379879" target="_blank" style={{ color: '#ffffff' }}>+91 9479379879</a></p>
                        {/* <p className="mb-2 text-white"><i className="bi bi-telephone text-primary me-2"></i><a href="tel:+919479379879" style={{ color: '#ffffff' }}>+91 9479379879</a></p> */}
                        <p className="mb-2 text-white"><i className="bi bi-envelope-open text-primary me-2"></i><a href='mailto:suraj@jaymaaagrochemicals.com' style={{ color: '#ffffff' }}>suraj@jaymaaagrochemicals.com</a></p>
            </div>
             <div className="col-lg-3 col-md-6">
                <p className="mb-2 text-white"><i className="bi bi-geo-alt text-primary me-2"></i><a href="https://maps.app.goo.gl/UvVxa2PRrd9fSdX17?g_st=aw" target="_blank" style={{ color: '#ffffff' }}>Shop No. 3A, Vishwakarma Nagar, Kota, Rajasthan, India(324005)</a></p>
            </div>
            <div className="col-lg-3 col-md-6">
                <p className="mb-2 text-white"><i className="bi bi-envelope-open text-primary me-2"></i><a href='mailto:info@jaymaaagrochemicals.com' style={{ color: '#ffffff' }}>info@jaymaaagrochemicals.com </a></p>
               {/* <p className="mb-2 text-white"><a href='mailto:purchase@jaymaaagrochemical.com' style={{ color: '#ffffff' }}>purchase@jaymaaagrochemical.com</a></p> */}
            </div>
        </div>
    </div>
    <div className="container-fluid footer-bg text-secondary text-center border-top py-4 px-5">
        <p className="m-0 text-white">Copyright &copy; JAY MAA AGRO CHEMICALS. All Rights Reserved.</p>
    </div>
            {/* <!-- Footer End --> */}
        </>);    
         
}

export default Footer;
