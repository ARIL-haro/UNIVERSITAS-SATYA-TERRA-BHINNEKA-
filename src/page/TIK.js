import React from "react";
import "./TIK.css";

function TIK(){
    return(
       <div>
            <div className="r1 a">
                <h1 className="r2 fw-bold p-5">Fakultas Teknologi dan Informasi</h1>
            </div>
            <div className="m-3">
                <h3 className="text-justify fw-bold">Program Studi S1 Informatika</h3>
                <div className="row">
                    <div className="col-8 pt-3">
                        <p className="text-justify p">Program studi ini membekali mahasiswa dengan pengetahuan dan keterampilan untuk mempelajari pemrograman dan komputasi, pengembangan perangkat lunak, serta perancangan komputer, multimedia, website, dan artificial intelligence.
                        Dengan mengedepankan project-based learning, program studi ini akan membekali mahasiswa/i dengan pengetahuan dan keterampilan yang relevan, terbaru (up to date), dan berkelanjutan.</p>
                        <h4 className="fw-bold">Prospek Karir</h4>
                        <p className=" text-justify p">Technopreneur, data engineer, software engineer, pengembang website dan aplikasi, SEO specialist, konsultan IT, pengembang game, dan lain sebagainya.</p>
                    </div>
                    <img src="img/001a.jpeg" alt="001a" className="col-4" style={{height:"250px"}} />
                </div>
               
            </div>
       </div>
        
    )
}
export default TIK;