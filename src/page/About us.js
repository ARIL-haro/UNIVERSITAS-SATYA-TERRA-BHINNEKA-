import React from "react";
import "./TIK.css";


function About(){
    return(
        <div>
            <div className="r1 k">
                <h1 className="r2 fw-bold p-5">VISI MISI 
                    <br/>dan NILAI DASAR YAYASAN
                </h1>
            </div>
            <div className="row justify-content-center mt-5 ">
                <div className="col-8 align-items-center">
                    <h1 className="text-center fw-bold">VISI</h1>
                    <p className="text-center ">“Menjadi perguruan tinggi yang unggul dalam mengembangkan ilmu pengetahuan, teknologi, dan penelitian yang berbasis prinsip berkelanjutan, berwawasan global, inovatif, dan inklusif untuk meningkatkan pembangunan manusia Indonesia secara holistik pada tahun 2048.”</p>
                </div>
                <div className=" col-9 mt-5">
                    <h1 className="text-center fw-bold">MISI</h1>
                    <div className="my-2 p-3 ">
                       <ul >
                            <li>Menyelenggarakan pendidikan berbasis teknologi dan penelitian, berprinsip inklusif, berwawasan global, berkelanjutan, dan bermanfaat.</li>
                            <li>Menyelenggarakan penelitian yang kolaboratif, interdisipliner, inovatif, dan bermanfaat</li>
                            <li>Menyelenggarakan pengabdian kepada masyarakat yang efektif, partisipatif, dan tepat sasaran.</li>
                            <li>Membangun ekosistem universitas yang berkelanjutan, inklusif, egaliter, suportif, dan demokratis.</li>
                            <li>Mengembangkan kualitas dan kompetensi civitas akademika.</li>
                        </ul>
                    </div>
                </div>
                <div className=" col-11 mt-5 mb-3">
                    <h1 className="text-center fw-bold">NILAI</h1>
                    <div className="row justify-content-center">
                        <div className="col-2 p-3 u">
                            <h5 className="fw-bold h">Beriman</h5>
                            <ul>
                                <li>Religius</li>
                                <li>Berakhlak Mulia</li>
                            </ul>
                        </div>
                        <div className="col-2 p-3 ms-2 u">
                            <h5 className="fw-bold h">Berdaya Karya</h5>
                            <ul>
                                <li>Cerdas</li>
                                <li>Bernalar Kritis</li>
                                <li>Mandiri</li>
                                <li>Kreatif</li>
                                <li>Produktif</li>
                                <li>Inovatif</li>
                                <li>Kolaboratif</li>
                                <li>Kewirausahaan</li>
                            </ul>
                        </div>
                        <div className="col-2 p-3 ms-2 u">
                            <h5 className="fw-bold h">Berbudaya</h5>
                            <ul>
                                <li>Humanis</li>
                                <li>Toleransi</li>
                                <li>Integritas</li>
                            </ul>
                        </div>
                        <div className="col-2 p-3 ms-2 u">
                            <h5 className="fw-bold h">Berbhineka</h5>
                            <ul>
                                <li>Cinta tanah air</li>
                                <li>Inklusif</li>
                                <li>Anti-diskriminasi</li>
                            </ul>
                        </div>
                        <div className="col-2 p-3 ms-2 u">
                            <h5 className="fw-bold h">Berkelanjutan</h5>
                            <ul>
                                <li>Peduli lingkungan</li>
                                <li>Pembelajar seumur hidup</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default About;