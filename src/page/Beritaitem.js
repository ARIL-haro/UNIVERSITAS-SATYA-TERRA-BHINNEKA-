import React from "react";
import "./TIK.css";

function Beritaitem(){
    return(
        <div className="row">
           
            <div className="col-2  ms-5 mb-3">
                <h3 className="fw-bold">Berita Terbaru</h3>
                <div className="column ">
                    <div className="  p-3 o">
                        <a href="#"><img src="img/002b.jpg" alt="001d" style={{width:"175px"}}/></a>
                    </div>
                    <div className=" mt-3 p-3  u">
                        <a href="#"><img src="img/003b.jpeg" alt="001d" style={{width:"175px"}}/></a>
                    </div>
                    <div className="mt-3 p-3  u">
                        <a href="#"><img src="img/004b.jpeg" alt="001d" style={{width:"175px"}}/></a>
                    </div>
                    <div className="mt-3 p-3  u">
                        <a href="#"><img src="img/005b.jpeg" alt="001d" style={{width:"175px"}}/></a>
                    </div>
                </div>
            </div>
            <div className="row col-9  mt-5 ms-5 mb-3 ">
                <div className="r1 ab">
                   <h3 className="r2 fw-bold p-5">Mengembangkan Mata Kuliah Wajib Pendidikan
                        untuk Pembangunan Berkelanjutan, ST Bhinneka Menjadi
                         Founding Member Jejaring Internasional Climate-U
                   </h3>
                </div>
                <div className=" align-items-center y">
                    <p className="text-justify mt-3 p">Berawal dari obrolan ringkas di sebuah sesi diseminasi Climate-U di University College London (UCL) berlanjut penjajakan kerjasama di Senate House dengan Prof. Tristan McCowan, ST Bhinneka resmi menjadi founding member jejaring internasional Climate-U. Climate-U sendiri adalah projek penguatan peran perguruan tinggi dan partisipasi komunitas lokal dalam merespon krisis iklim dan isu-isu sustainability. Berpusat di UCL, projek tersebut diikutsertai 19 universitas dan 3 institusi yang kemudian melakukan penelitian dan pemberdayaan masyarakat di negara masing-masing. Tidak kurang dari 9 negara menjadi lokasi projek tersebut, tersebar di Asia, Afrika, Eropa, Amerika Latin, hingga Pasifik. Dari Indonesia, ST Bhinneka menjadi satu-satunya perwakilan.</p>
                    <p className="text-justify p">Sebagai langkah transformasi Climate-U menjadi sebuah jejaring sekaligus diseminasi hasil penelitian dan pemberdayaan selama hampir dua tahun belakangan, pada 16-20 Oktober 2023, bertempat di UCL, Senate House, dan Woburn House, Climate-U mengadakan sejumlah kegiatan baik yang bersifat internal maupun yang dibuka untuk publik. Rangkaian kegiatan tersebut menjadi acara puncak projek Climate-U walaupun projeknya baru akan resmi selesai pada Januari 2024. Di antara yang dibuka untuk publik dan menjadi acara inti adalah agenda berikut: </p>

                </div>
            </div>
            
        </div>
    )
}
export default Beritaitem;