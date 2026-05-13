import React from "react";
import "./home.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Homeitem() {
  return (
    <div
      id="demo"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="3000"
    >
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#demo"
          data-bs-slide-to="0"
          className="active"
        ></button>
        <button
          type="button"
          data-bs-target="#demo"
          data-bs-slide-to="1"
        ></button>
        <button
          type="button"
          data-bs-target="#demo"
          data-bs-slide-to="2"
        ></button>
      </div>
      <div className="carousel-inner">
        <div className="carousel-item active">
          <div className=" ari if row">
            <h1 className="fw-bold a1 p-5" style={{ width: "750px" }}>
              SELAMAT DATANG UNIVERSITAS SATYA TERRA BHINNEKA
            </h1>
          </div>
        </div>
        <div className="carousel-item">
          <div className=" snaf if row">
            <div className="row py-5 be">
              <div className="col-6 b2 ms-3 ">
                <h1>Sambutan Pendiri Yayasan Perguruan Sultan Iskandar Muda</h1>
                <p>
                  Salam Sejahtera, Assalamualaikum, Om Swastiastu, Namo
                  Buddhaya, Salam Kebajikan, Horas
                </p>
                <p>
                  Berawal dari kegelisahan melihat segregasi sosial, ketimpangan
                  ekonomi, serta diskriminasi rasial dan yang berbasis
                  agama/kepercayaan, saya memutuskan untuk meninggalkan karir
                  saya sebagai dokter demi mendirikan Yayasan Perguruan Sultan
                  Iskandar Muda (YPSIM). Selain untuk memperkuat nilai-nilai
                  keberagaman, kesetaraan, dan keberlanjutan, yayasan tersebut
                  juga diharapkan mampu memfasilitasi tumbuh-kembang minat dan
                  potensi anak muda lintas agama, suku, dan kelas
                  sosial-ekonomi.
                </p>
                <p>
                  Demi mencapai niat mulia di atas, YPSIM menyelenggarakan
                  pendidikan mulai dari tingkat anak usia dini, dasar, menengah
                  bawah, menengah atas, dan kejuruan. Tahun ini, di usianya yang
                  ke-35, YPSIM merintis pembangunan Universitas Satya Terra
                  Bhinneka. Sesuai dengan filosofi namanya, Universitas Satya
                  Terra Bhinneka didesain menjadi universitas yang berkesadaran
                  keberagaman dan keberlanjutan dengan komitmen penuh terhadap
                  kebenaran ilmu pengetahuan dan kebaikan kemanusiaan. Harapan
                  saya, Universitas Satya Terra Bhinneka dapat melahirkan
                  lulusan yang tidak hanya memiliki kompetensi global, tetapi
                  juga berkesadaran keberagaman serta mampu memberi dampak
                  positif yang berkelanjutan.
                </p>
              </div>
              <div className="col-3 column">
                <div className="">
                  <img
                    src="img/sofyan1.png"
                    className="img-fluid rounded-start"
                    alt="dr.sofyantan"
                  />
                </div>
                <div className="card-text text-center ct1">
                  <h2>dr. Sofyan Tan</h2>
                  <p>Ketua Dewan Pembina YPSIM Anggota Komisi X DPR RI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="carousel-item">
          <div className=" ar if row">
            <div className="row py-5 be">
              <div className="col-8 b2 ms-3 ">
                <h1>Sambutan Rektor Universitas Satya Terra Bhinneka</h1>
                <p>
                  Di tengah disrupsi teknologi dan krisis iklim yang mengancam,
                  peran perguruan tinggi dalam mempersiapkan generasi mendatang
                  yang kompeten dan berkesadaran ekologis menjadi semakin
                  penting.Untuk menjawab tantangan tersebut, Universitas Satya
                  Terra Bhinneka melaksanakan, pertama, pembelajaran holistik
                  yang mengintegrasikan sesi di dalam kelas dan di luar kelas
                  serta mendorong mata kuliah interdisipliner,
                  <br />
                  Kedua, menjaring dosen profesional lulusan dalam dan luar
                  negeri, mempersiapkan fasilitas pembelajaran yang memadai dan
                  budaya kuliah yang inklusif
                  <br />
                  Ketiga, kami membangun Centre for Research, Innovation,
                  Sustainability, and Entrepreneurship untuk peningkatan
                  kualitas riset dan memfasilitasi minat mahasiswa dalam
                  berwirausaha dan berinovasi.
                  <br />
                  Keempat, membangun jejaring dan kemitraan lintas pemangku
                  kepentingan secara lokal, nasional, dan internasional untuk
                  mendukung pembelajaran yang menjawab kebutuhan di masa kini
                  dan masa datang.
                  <br />
                  Kelima, membangun ekosistem civitas akademika bagi dosen dan
                  mahasiswa yang mendorong kualitas pembelajaran, penelitian,
                  dan pengabdian kepada masyarakat semakin optimal.
                  <br />
                  Dengan keyakinan bahwa perguruan tinggi harus menjadi “alma
                  mater” (ibu asuh), kami percaya bahwa perguruan tinggi harus
                  menjadi ruang di mana keberagaman dirayakan, inklusivitas
                  dirawat, kesadaran ekologis diperkuat, dan potensi mahasiswa
                  didukung untuk tumbuh.
                  <br />
                  Kami percaya bahwa dengan upaya kolaboratif dan visioner
                  tersebut, Universitas Satya Terra Bhinneka dapat menjadi
                  kampus terdepan di Indonesia yang menginkorporasi “kurikulum
                  hijau” dan konsep inklusivitas ke dalam pembelajaran sambil
                  tetap adaptif terhadap, dan inovatif untuk menjawab, kebutuhan
                  industri yang akseleratif dan isu sosial yang mendesak.
                  <br/>Mari bertumbuh bersama Universitas Satya Terra Bhinneka.
                </p>
              </div>
              <div className="col-3 column">
                <div className="">
                  <img
                    src="img/tracey.png"
                    className="img-fluid rounded-start"
                    alt="dr.sofyantan"
                  />
                </div>
                <div className="card-text text-center ct1 ">
                  <h2>Dr. Tracey Yani Harjatanaya, B.A., M.A., M.Sc, DPhil</h2>
                  <p>Rektor Universitas Satya Terra Bhinneka</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#demo"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#demo"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default Homeitem;
