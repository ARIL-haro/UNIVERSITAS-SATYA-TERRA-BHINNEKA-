import React, { Fragment } from "react";
import "./home.css";
import { FaArrowRight } from "react-icons/fa";
import { SlBookOpen, SlGraduation } from "react-icons/sl";
import { PiBankThin } from "react-icons/pi";
import Homeitem from "./Homeitem";

class Home extends React.Component {
  render() {
    return (
      <Fragment>
        <main>
          <Homeitem />
          <h1 className="text-center mt-5">
            Program Pendidikan yang Cocok untuk Anda
          </h1>
          <div className="row d-flex justify-content-center">
            <div className="card col-4 m-5">
              <img
                src="img/kesehatan.jpg"
                alt="foto 001"
                style={{ width: "auto" }}
              />
              <div className="text-muted card-body">
                <h4 className="card-title text-center fw-bold">
                  Program Sarjana
                </h4>
                <p className="text-center">
                  <br/> S1 Agribisnis
                  <br/> S1 Informatika
                  <br/> S1 Bisnis Digital
                  <br/> S1 Kewirausahaan
                  <br/> S1 Manajemen Hutan
                </p>
              </div>
            </div>
            <div className="card col-4  m-5">
              <img
                src="img/ekonomi.jpg"
                alt="foto 001"
                style={{ width: "auto" }}
              />
              <div className="text-muted card-body ">
                <h4 className="card-title text-center fw-bold">Program D3</h4>
                <p className="text-center">D3 Kebidanan</p>
              </div>
            </div>
          </div>
          <div className="container d-grid text-center mb-5">
            <div className="col-12 border-bottom border-2 border-dark">
              <h1>
                <PiBankThin />
              </h1>
              <h3>Visi Misi</h3>
              <p>
                Berkelanjutan{" "}
                <a href="/About">
                  <FaArrowRight />
                </a>
              </p>
            </div>
            <div className="row ">
              <div className="col-6 border-end border-2 border-dark pt-3 ">
                <h2>
                  <SlBookOpen />
                </h2>
                <h3>Nilai dasar yayasan</h3>
                <p>
                  Berdedikasi{" "}
                  <a href="/About">
                    <FaArrowRight />
                  </a>
                </p>
              </div>
              <div className="col-6 pt-3">
                <h1>
                  <SlGraduation />
                </h1>
                <h3>Filosofi</h3>
                <p>
                  Berkebhinnekaan{" "}
                  <a href="/Profil">
                    <FaArrowRight />
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="qe">
            <div className="row d-flex justify-content-center q1">
              <div className="col-8 my-3 bg-light text-center">
                <h2 className="text-center">
                  <br />
                  <h1>
                    <PiBankThin />
                  </h1>
                  Sustainable Development Goals
                </h2>
                <p>
                  “Universitas Satya terra Bhinneka sebagai institusi pendidikan
                  tinggi di Indonesia berkomitmen dalam melaksanakan berbagai
                  program terkait SDGs. Seluruh fakultas telah menyusun program
                  dan kegiatan untuk mencapai 17 tujuan dalam SDGs. Hal ini
                  dalam rangka mendukung komitmen Pemerintah Indonesia dalam
                  mencapai target nasional SDGs.”
                </p>
                <br />
                <a
                  href="#"
                  className="btn btn-primary text-center mb-3 fw-bold"
                >
                  SELENGKAPNYA
                </a>
              </div>
            </div>
          </div>
          <h1 className="text-center mt-5 mb-3">Temukan kami</h1>
          <div className="text-center">
            <section className="location">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15928.239997626537!2d98.60224124999516!3d3.5736773584948005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30312fc7e012030d%3A0x376fa497cff6be89!2sUniversitas%20Satya%20Terra%20Bhinneka!5e0!3m2!1sen!2sid!4v1719913957799!5m2!1sen!2sid"
                style={{ width: "100%", height: "450px" }}
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </section>
          </div>
        </main>
      </Fragment>
    );
  }
}
export default Home;
