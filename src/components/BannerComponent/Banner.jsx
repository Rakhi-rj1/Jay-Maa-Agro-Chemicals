import './Banner.css';

function Banner() {
    return (
        <>
          <div className="container-fluid p-0">
        <div id="header-carousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img className="w-100" src="public/assets/img/banner.jpg" alt="Image"/>
                    <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                        <div className="p-3" style={{ maxWidth: '900px' }}>
                            {/* <!-- <h5 className="text-white text-uppercase">Search For Best Deals</h5> --> */}
                            <h1 className="display-1 text-white mb-md-4">Welcome to <span>JAY MAA AGRO CHEMICALS</span></h1>
                            <p className="mb-0">A company with expertise in supplying &amp; trading of Chemicals &amp; Solvents</p>

                             </div>
                    </div>
                </div>
                
            </div>
            
        </div>
    </div>
            {/* Carousel End */}
            {/* <h1>Banner</h1> */}
        </>
    );
}

export default Banner;
