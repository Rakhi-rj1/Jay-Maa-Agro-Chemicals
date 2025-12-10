import './ProductGallery.css'
import { HashLink } from 'react-router-hash-link';
function ProductGallery(){
         
   return(
         <>
                 {/* <!-- Product gallery --> */}
    <div className="container-fluid pt-6 px-5" id='pg'>
        <div className="text-center mx-auto mb-5"style={{ maxWidth: "600px" }}>
            <h1 className="display-5 mb-0 text-primary">Our Product </h1>
            <hr className="w-25 mx-auto bg-primary"/>
        </div>
        <div className="row g-5">
            <div className="col-lg-4 col-md-6">
                <div className="service-item bg-secondary text-secondary px-20 justify-content-left" style={{padding: "10px"}}>
                         <br/>
                        <p className='md-3' >
                          <b >Acetic Acid:</b> Solvent/50kg drum/200KG Drum<br/>
                           <b>Hydrogen peroxide:</b> 50KG CARBOY/POWDER<br/>
                           <b>Phosphoric Acid:</b> 85% Food grade/50kg/35kg/drum Liquid<br/>
                           <b>Potassium Chloride:</b> Powder, 50kg/25kg bag<br/>
                           <b>Phosphoric Acid 85%:</b> Food grade/50kg/35kg/drum Liquid<br/>
                        </p>
                    </div>
            </div>
            <div className="col-lg-4 col-md-6">
                <div className="service-item bg-secondary text-secondary px-20 justify-content-left" style={{padding: "10px"}}>
                        <p className='md-3' >
                           <b>Citric Acid:</b> Anhy/Mono Powder<br/>
                           <b>Sodium Metabisulfite:</b> Powder 25kg bag,1.48gram/cm3,mol weight 190.107g/mol<br/>
                           <b>Calcium Carbonate:</b> Powder,50kg bag,purity 99.5%<br/>
                           <b>STPP:</b> Food grade/Industria Grade/50kg/25kg,367.864 gram/mol,purity 99%<br/>
                        </p>
                    </div>
            </div>
            <div className="col-lg-4 col-md-6">
                <div className="service-item bg-secondary text-secondary px-20 justify-content-left" style={{padding: "10px"}}>
                        
                        <p className='md-3' >
                          <b>Methylene Cloride:</b> Solvent 200liter/drum, <br/>
                           <b>Ethylene Glycol:</b> Liquid,200liter/drum<br/>
                           <b>Sodium bicarbonate:</b> Powder/50kg bag, Food grade, Backing soda<br/>
                           <b>Pollyvinyl Alcohol:</b> Powder 20kg,25kg,Purity 99%<br/>
                           </p>
                    </div>    
            </div>
            <div className="col-lg-4 col-md-6">
                <div className="service-item bg-secondary text-secondary px-20 justify-content-left" style={{padding: "10px"}}>
                        
                        <p className='md-3' >
                           <b>Sodium Sulphate:</b> Powder 50kg,Purity 99.9%<br/>
                           <b>Melamine:</b> Powder/25kg bag,Food grade,Industrial grade<br/>
                           <b>Toluene:</b> Solvent 200liter/drum,hazardous<br/>
                           <b>Polyethylene(PE):</b> Granules<br/>
                           <b>Titanum Dioxide:</b> Food Grade<br/>
                           </p>
                    </div>    
            </div>
            <div className="col-lg-4 col-md-6">
                <div className="service-item bg-secondary text-secondary px-20 justify-content-left" style={{padding: "10px"}}>
                        
                        <p className='md-3' >
                            <b>Sorbic Acid:</b> Food Grade/Granular/25kg bag<br/>
                            <b>Pottasium Sorbate:</b> Food Grade/Granular/25kg cartoon<br/>
                            <b>DMF:</b> Liquid<br/>
                            <b>Proplyne Glycol:</b> Powder/25kg bag<br/>
                            <b>Melamine:</b> Powder/25kg bag<br/>
                           </p>
                    </div>    
            </div>
            <div className="col-lg-4 col-md-6">
                <div className="service-item bg-secondary text-secondary px-20 justify-content-left" style={{padding: "10px"}}>
                        
                        <p className='md-3' >
                            <b>Formic Acid:</b> Liquid<br/>
                            <b>CAA/CAM:</b> Powder/25kg bag<br/>
                            <b>Xathan Gum:</b> Powder/25kg bag<br/>
                            <b>Mono Sodium Glutamate:</b> Powder/25kg bag<br/>
                            <b>Glycerin:</b> 99.9%, Liquid,200kg,drum<br/>
                            <b>Ascorbic Acid:</b> Powder/25kg bag<br/>
                           </p>
                    </div>    
            </div>
        </div>
        <br/><br/>
    </div>
    {/* <!-- Product gallery End --> */}
                </>
    )
}
export default ProductGallery;