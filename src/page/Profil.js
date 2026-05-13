import React from "react";
import "./TIK.css";

function Profil(){
    return(
        <div>
            <div className="r1 f">
                <h1 className="r2 fw-bold p-5">Profil </h1>
            </div>
            <div className="row justify-content-center mt-5 ">
                <div className="col-8 align-items-center">
                    <h3 className="text-center fw-bold">Profil Universitas</h3>
                    <p className="text-justify p">Universitas ST Bhineka merupakan perguruan tinggi yang berlokasi di Medan Sunggal dan bervisi menjadi perguruan tinggi terdepan dalam mengembangkan ilmu pengetahuan, teknologi, dan riset yang berbasis nilai-nilai keberkelanjutan (sustainability) dan keberagaman. Melalui perencanaan tata kelola fasilitas, pengembangan kurikulum, dan penumbuhan budaya institusi yang inklusif, kolaboratif, dan inovatif, Universitas ST Bhineka berkomitmen menjadi alma mater (secara harfiah berarti “ibu yang mengasuh”) yang “melahirkan” generasi muda yang kritis, kompeten, berdaya saing, dan berkesadaran ekologis dan multikultural.</p>
                    <p className="text-justify p">Universitas Satya Terra Bhinneka menggunakan kombinasi 3 bahasa; 1 bahasa asing (latin), 1 bahasa Asia yang mempengaruhi bahasa Indonesia (Sanskerta), dan 1 bahasa lokal (Jawa Kuno). Ini melambangkan relevansi Universitas Satya Terra Bhinneka dalam dunia internasional, regional (Asia), dan lokal (Indonesia). Universitas Satya Terra Bhinneka menggunakan wawasan internasional, regional, dan lokal dalam membangun generasi bangsa yang akan menjadi agen perubahan di dunia internasional, regional, dan lokal.</p>
                </div>
                <div className=" col-8 mt-5">
                    <h3 className="text-center fw-bold">Filosofi Nama</h3>
                    <div className="my-2">
                        <div className="row y">
                            <div className="col-5">
                                <h5 className="fw-bold">Satya (Sanskerta)</h5>
                                <ul className="border-end">
                                    <li><i className="fw-bold">Truth</i> (kebenaran/kejujuran)</li>
                                    <li><i className="fw-bold">Essence</i> (inti/pokok/dasar)</li>
                                    <li><i className="fw-bold">Virtue</i> (kebajikan/kebaikan/nilai baik)</li>
                                    <li><i className="fw-bold">Loyal</i> (Setia)</li>
                                </ul>
                            </div>
                            <div className="col-7">
                                <ul className="mt-5">
                                    <li>Kebenaran ilmu pengetahuan menjadi inti proses pembelajaran.</li>
                                    <li>Digunakan untuk kebaikan kelangsungan hidup manusia dan alam sekitar.</li>
                                </ul>
                            </div>
                        </div>
                        <div className="row mt-3 y">
                            <div className="col-5">
                                <h5 className="fw-bold">Terra (Latin)</h5>
                                <ul className="border-end">
                                    <li><i className="fw-bold">Earth</i> (bumi)</li>
                                    <li><i className="fw-bold">Land </i> (tanah)</li>
                                </ul>
                            </div>
                            <div className="col-7">
                                <ul className="mt-4">
                                    <li>Pembelajaran dan fasilitas penunjang didesain dengan kesadaran keberlanjutan (sustainability).</li>
                                </ul>
                            </div>
                        </div>
                        <div className="row mt-3 y">
                            <div className="col-5">
                                <h5 className="fw-bold">Bhinneka (Jawa Kuno)</h5>
                                <ul className="border-end">
                                    <li><i className="fw-bold">Diversity</i> (keanekaragaman)</li>
                                </ul>
                            </div>
                            <div className="col-7">
                                <ul className="mt-4">
                                    <li>Nilai keberagaman yang inklusif menjadi pondasi budaya institusi.</li>
                                    <li>Keberagaman bisa diartikan keberagaman sosial, intelektual, dan praktikal.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className=" col-12 mt-5 mb-3">
                    <h3 className="text-center fw-bold">Filosofi Logo
                        <br/><img className="mt-5" src="img/ustb1.png" alt="ustb" style={{width:"400px"}}/>
                    </h3>
                    <div className="row justify-content-center">
                        <div className="col-2 p-3 u">
                            <img src="img/001d.png" alt="001d" style={{width:"60px"}}/>
                            <h5 className="fw-bold h">Global & Sustainable</h5>
                            <p className="text-justify p">Melambangkan kebaikan kelangsungan hidup manusia dan alam sekitarnya secara keberlanjutan.</p>
                        </div>
                        <div className="col-2 p-3 ms-2 u">
                            <img src="img/002d.png" alt="001d" style={{width:"60px"}}/>
                            <h5 className="fw-bold h">Diversity</h5>
                            <p className="text-justify p">Terbentuk dari gabungan orang orang yang saling merangkul dari latar belakang yang beragama. Dan tidak berorientasi pada golongan, agama, ideologi atau kelompok tertentu.</p>
                        </div>
                        <div className="col-2 p-3 ms-2 u">
                             <img src="img/003d.png" alt="001d" style={{width:"60px"}}/>
                             <h5 className="fw-bold h">Grow</h5>
                            <p className="text-justify p">ST Bhinneka berkomitmen untuk menghasilkan generasi bangsa menjadi agen perubahan di dunia dengan membangun pola pikir yang merdeka, bernalar kritis, dan setia pada hakikat dan tujuan pendidikan yang sebenarnya.</p>
                        </div>
                        <div className="col-2 p-3 ms-2 u">
                            <img src="img/004d.png" alt="001d" style={{width:"60px"}}/>
                            <h5 className="fw-bold h">Multi colors</h5>
                            <p className="text-justify p">Logo ST Bhinneka memiliki 5 warna yang menggambarkan Pancasila</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Profil;