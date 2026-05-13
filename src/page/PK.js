import React from "react";
import "./TIK.css";

function PK(){
    return(
        <div>
            <div className="r1 d">
                <h1 className="r2 fw-bold p-5">FAKULTAS PERTANIAN DAN KEHUTANAN </h1>
            </div>
            <div className="m-3">
                <h3 className="text-justify fw-bold">Program Studi S1 Agribisnis</h3>
                <div className="row">
                    <div className="col-8 pt-3">
                        <p className="text-justify p">Program studi ini memadukan pengetahuan dan keterampilan agrikultural dengan keahlian berbisnis, memanfaatkan kemajuan teknologi komunikasi dalam era pemasaran dgital. Dalam prodi ini, mahasiswa/i akan belajar mengenai ekonomi sumber daya alam dan lingkungan, ekonomi pembangunan pertanian, agroindustri, pertanahan, pengelolaan perkebunan, hukum agraria, tata niaga pertanian, hingga pengelolaan bisnis pertanian.
                          Program studi ini mengkombinasikan pembelajaran di kelas dengan praktek di lapangan, cocok bagi mahasiswa/i yang tertarik mengembangkan bisnis pertanian yang berkelanjutan.</p>
                          <h4 className="fw-bold">Prospek Karir</h4>
                          <p className=" text-justify p">Founder start up berbasis pertanian, konsultan pertanian, pengusaha produk pertanian, pegiat LSM yang mendampingi para petani, penyalur produk pertanian, dan lain sebagainya.</p>
                    </div>
                    <img src="img/005a.jpeg" alt="005a" className="col-4" style={{height:"250px"}} />
                </div>
                
            </div>
            <div className="m-3">
                <h3 className="text-justify fw-bold">Program Studi S1 Manajemen Hutan</h3>
                <div className="row">
                    <div className="col-8 pt-3 p">
                        <p className="text-justify ">Program studi ini membekali mahasiswa/i dengan pengetahuan dan keterampilan mengenai ekologi hutan dan posisi hutan dalam kontek sosio-antropologis, manajemen kesatuan pengelolaan hutan, analisis mengenai dampak lingkungan, konservasi sumber daya hutan, ilmu tanah hutan, ekologi hutan, anatomi dan identifikasi kayu. Mahasiswa/i juga akan dibekali bisnis berbasis kehutanan yang berkelanjutan.
                          Program ini mengkombinasikan pembelajaran di kelas, praktikum di laboratorium dan praktek di lapangan.</p>
                          <h4 className="fw-bold">Prospek Karir</h4>
                          <p className=" text-justify p">Ahli konservasi hutan, spesialis konservasi alam, pengawas hutan, ahli peta geografi, peneliti geografi, pegiat LSM di bidang konservasi hutan, peneliti, sociopreneur produk-produk kehutanan yang berkelanjutan.</p>
                    </div>
                    <img src="img/006a.jpeg" alt="006a" className="col-4" style={{height:"250px"}} />
                </div>
                
            </div>
        </div>
    )
}
export default PK;