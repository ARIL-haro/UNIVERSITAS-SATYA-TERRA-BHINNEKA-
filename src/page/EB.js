import React from "react";
import "./TIK.css";

function EB(){
    return(
        <div>
            <div className="r1 b">
                <h1 className="r2 fw-bold p-5">FAKULTAS EKONOMI DAN BISNIS</h1>
            </div>
            <div className="m-3">
                <h3 className="text-justify fw-bold">Program Studi S1 Bisnis Digital</h3>
                <div className="row">
                    <div className="col-8 pt-3">
                        <p className="text-justify p">Program studi ini membekali mahasiswa dengan pengetahuan dan keterampilan untuk mengoptimalkan internet untuk berbisnis secara digital secara berkelanjutan. Mahasiswa/i akan dibekali dengan pengetahuan dan keterampilan berkenaan dengan perilaku konsumen, e-commerce, komunikasi digital, sosial media, hingga analisa big data.
                           Program ini mengedepankan pendekatan project-based learning, cocok untuk mahasiswa/i yang tertarik mengoptimalisasikan ruang digital untuk berwirausaha.</p>
                        <h4 className="fw-bold">Prospek Karir</h4>
                        <div className=" text-justify p">Founder start-up berbasis digital, Chief Marketing Officer perusahaan, analis bisnis digital, big data scientist, pelaku bisnis digital, konsultan bisnis berbasis digital, dan lain sebagainya.</div>
                    </div>
                    <img src="img/002a.jpeg" alt="002a" className="col-4" style={{height:"250px"}} />
                </div>
                
            </div>
            <div className="m-3">
                <h3 className="text-justify fw-bold">Program Studi S1 Kewirausahaan</h3>
                <div className="row">
                    <div className="col-8 pt-3 p">
                        <p className="text-justify ">Program studi ini mengembangkan pengetahuan dan keterampilan yang mendukung mahasiswa/i untuk menjadi seorang pengusaha (entrepreneur), seperti strategi pengembangan produk, pemasaran, industri kreatif, serta pengelolaan bisnis dan keuangan yang berkelanjutan. Dalam prodi ini mahasiswa akan belajar ekonomi mikro dan makro, manajemen sumberdaya manusia, sistem informasi bisnis, bisnis internasional.
                            Program ini mengedepankan pendekatan project-based learning, cocok bagi mahasiswa/i yang ingin memulai bisnis.</p>
                        <h4 className="fw-bold">Prospek Karir</h4>
                        <div className="text-justify p">Founder start-up, CEO, pebisnis, konsultan bisnis, analis pemasaran, konsultan perusahaan, investor, manajer investasi, penyusun kebijakan strategis perusahaan, dan lain sebagainya.</div>
                    </div>
                    <img src="img/003a.jpeg" alt="003a" className="col-4" style={{height:"250px"}} />
                </div>
                
            </div>
        </div>
    )
}
export default EB;