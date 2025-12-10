import './About.css';
import { HashLink as Link } from 'react-router-hash-link';
function About() {
  return (
    <>
      {/* <!-- About Start --> */}
    <div className="container-fluid bg-secondary p-0" id='about'>
        <div className="row g-5 align-items-center" style={{ margin: '0 20px 0 20px' }}>
            <div className="col-lg-12" >
                <h6 className="section-title text-start text-primary text-uppercase"> About Us</h6>
                <h1 className="display-5 mb-4">Welcome To <span className="text-primary">JAY MAA AGRO CHEMICALS</span></h1>
                <h4 className="text-secondary mb-4">JAY MAA AGRO CHEMICALS, registered in Kota, Rajasthan, is a trusted name in the supply of premium quality chemicals for agriculture, food, pharmaceuticals, and industry.
With a strong market presence across India, USA, and several other countries, we are committed to delivering excellence, reliability, and innovation in every product we offer.

</h4>
<div>
                <p className="mb-4 text-primary" style={{ textAlign: 'justify'  }}>
                  <i><b className='text-primary'>Diverse Range:</b> From essential agro chemicals to specialized industrial products.
						<br/><b className='text-primary'>Global Reach:</b> Serving customers in India, USA, and various international markets.
						<br/><b className='text-primary'>Trusted Brands:</b> Sourced from reputable manufacturers like Engine, TTCA, Fufeng, Luxi, and more.
<br/>
<b className='text-primary'>Quality Assurance:</b> Every product undergoes strict quality checks.<br/>
Customer Focus: Long-term relationships built on trust and satisfaction.
</i>
<br/>
<b className='text-primary'>Our Mission:</b>
To be a dependable global partner for farmers, industries, and businesses by supplying chemicals that ensure productivity, safety, and sustainable growth.
<br/>
<b className='text-primary'>Our Promise:</b>
From Kota, Rajasthan to the world — JAY MAA AGRO CHEMICALS delivers quality you can trust and service you can rely on.</p>
</div>
<div>
  <p className="mb-4 text-secondary" style={{ textAlign: 'justify' }}><b className='text-secondary'>Our Product Portfolio Includes:</b>
						<br/>Citric Acid Monohydrate, Citric Acid Anhydrous (Engine & TTCA brand), Monosodium Glutamate (Fufeng brand), DMF (Luxi), Formic Acid (Luxi), Acetic Acid, Hydrogen Peroxide, Phosphoric Acid 85%, Potassium Chloride, Sorbic Acid, Potassium Sorbate, Melamine, Xanthan Gum 200 Mesh, Titanium Dioxide, Ascorbic Acid.
						<br/>
						We also deal in a wide range of food-grade, pharmaceutical-grade, and agro-grade chemicals, ensuring that we adapt to evolving market demands and supply needs worldwide.</p>		
</div>
            </div>   
        </div>
    </div>
    {/* <!-- About End --> */}
    </>
  );
}

export default About;
