import React from "react";
import "./TIK.css";

function KS(){
    return(
       <div>
            <div className="r1 c">
                <h1 className="r2 fw-bold p-5">FAKULTAS KESEHATAN</h1>
            </div>
            <div className="m-3">
                <h3 className="text-justify fw-bold">Program Studi D3 Kebidanan</h3>
                <div className="row">
                    <div className="col-8 pt-3">
                        <p className="text-justify p">Program studi ini membekali mahasiswa/i dengan pengetahuan dan keterampilan yang berkaitan dengan kesehatan ibu hamil, kesehatan reproduksi, penanganan persalinan, ilmu kesehatan anak, epidemiologi, serta kesehatan masyarakat.
                           Program ini mengkombinasikan pembelajaran di kelas dengan praktek di lapangan.</p>
                        <h4 className="fw-bold">Prospek Karir</h4>
                        <p className=" text-justify p">Bekerja sebagai bidan ataupun perawat di instalasi kesehatan pemerintah seperti RSUD dan puskesmas dengan status ASN, bekerja di balai kesehatan atau rumah sakit swasta, atau membuka klinik sendiri jika sudah memenuhi syarat.</p>
                    </div>
                    <img src="img/004a.jpeg" alt="004a" className="col-4" style={{height:"250px"}} />
                </div>
                
            </div>
       </div>
        
    )
}
export default KS;