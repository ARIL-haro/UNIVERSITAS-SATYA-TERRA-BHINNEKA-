import React from "react";

 function Berita(){
    return(
        <div>
            <div className="r1 B1">
                <h1 className="r2 fw-bold p-5">BERITA TERBARU
                    <br/>ST BHINNKA
                </h1>
            </div>
            <div className="m-3 ms-5">
                <div className="row justify-content-center">
                    <div className="card col-6 mb-3">
                        <div className="row g-0">
                            <div className="col-4 mt-3 mb-3">
                                <img 
                                    src="img/002b.jpg" 
                                    className="img-fluid rounded-start" 
                                    alt="Danau" 
                                    />
                            </div>
                            <div className="col-8">
                                <div className="card-body">
                                    <h5 className="card-title">Mengembangkan Mata Kuliah Wajib Pendidikan untuk Pembangunan Berkelanjutan, ST Bhinneka Menjadi Founding Member Jejaring Internasional Climate-U
                                        <br/><a href="/Beritaitem" className="btn btn-primary text-center fw-bold ">Selengkapnya..</a></h5>                                    
                                </div>
                            </div>
                       </div>
                    </div>
                    <div className="card col-5 ms-5 mb-3">
                        <div className="row g-0">
                            <div className="col-4 mt-3 mb-3">
                                <img 
                                    src="img/003b.jpeg" 
                                    className="img-fluid rounded-start" 
                                    alt="003b" 
                                    />
                            </div>
                            <div className="col-8">
                                <div className="card-body">
                                    <h5 className="card-title">Lowongan Kerja Dosen Tetap Universitas ST Bhinneka
                                        <br/><a href="/Beritaitem" className="btn btn-primary text-center fw-bold mt-5">Selengkapnya..</a></h5>                                    
                                </div>
                            </div>
                       </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="card col-6 mb-3">
                        <div className="row g-0">
                            <div className="col-4 mt-3 mb-3">
                                <img 
                                    src="img/004b.jpeg" 
                                    className="img-fluid rounded-start" 
                                    alt="Danau" 
                                    />
                            </div>
                            <div className="col-8">
                                <div className="card-body">
                                    <h5 className="card-title">Belajar Praktik Baik Pendidikan Berkelanjutan dari SMU Academy
                                        <br/><a href="/Beritaitem" className="btn btn-primary text-center fw-bold mt-5 ">Selengkapnya..</a></h5>                                    
                                </div>
                            </div>
                       </div>
                    </div>
                    <div className="card col-5 mb-3 ms-5">
                        <div className="row g-0">
                            <div className="col-4 mt-3 mb-3">
                                <img 
                                    src="img/005b.jpeg" 
                                    className="img-fluid rounded-start" 
                                    alt="003b" 
                                    />
                            </div>
                            <div className="col-8">
                                <div className="card-body">
                                    <h5 className="card-title">Belajar Desain Gedung Ramah Lingkungan dari Singapore Sustainability Academy
                                        <br/><a href="/Beritaitem" className="btn btn-primary text-center fw-bold mt-3">Selengkapnya..</a></h5>                                    
                                </div>
                            </div>
                       </div>
                    </div>
                </div>
            </div>
        </div>
    )
 }
 export default Berita;