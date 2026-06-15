import SidebarAdmin from "../../components/sidebarAdmin";
import Header from "../../components/Header";
import CardWisata from "../../components/cardWisata";

// import gambar
import mapan from "../../assets/mapan.jpeg";
import danauAco from "../../assets/danauaco.jpeg";
import tabalas from "../../assets/tabalas.jpeg";
import geronggong from "../../assets/geronggong.jpeg";
import gunungS from "../../assets/gunungs.jpeg";
import danauBeluq from "../../assets/danaubeluq.jpeg";
import rajaq from "../../assets/rajaqkenohan.jpeg";
import batuqBura from "../../assets/batuqbura.jpeg";
import lamin from "../../assets/laminmancong.jpeg";
import tkp99 from "../../assets/tkp99.jpeg";

export default function adminDashboard({
  showSidebar,
  setShowSidebar
}) {

  const dataWisata = [
    {
      nama: "Air Terjun Mapan",
      deskripsi: "Air terjun alami di Linggang Bigung, mudah diakses dan cocok untuk rekreasi singkat.",
      gambar: mapan
    },
    {
      nama: "Danau Aco",
      deskripsi: "Danau alami dengan suasana tenang dan nilai budaya Dayak Tunjung.",
      gambar: danauAco
    },
    {
      nama: "Air Terjun Tabalas",
      deskripsi: "Wisata air terjun yang asri, cocok untuk piknik dan bermain air.",
      gambar: tabalas
    },
    {
      nama: "Air Terjun Geronggong",
      deskripsi: "Air terjun unik dengan aliran melewati batu besar dan suasana teduh.",
      gambar: geronggong
    },
    {
      nama: "Gunung S",
      deskripsi: "Destinasi dengan panorama negeri di atas awan, cocok untuk camping.",
      gambar: gunungS
    },
    {
      nama: "Danau Beluq",
      deskripsi: "Danau berbentuk lingkaran dengan air jernih dan suasana tenang.",
      gambar: danauBeluq
    },
    {
      nama: "Rajaq Kenohan Lewai Langit",
      deskripsi: "Panorama Danau Jempang dari dermaga kayu dengan suasana damai.",
      gambar: rajaq
    },
    {
      nama: "Batuq Bura",
      deskripsi: "Bumi perkemahan dengan hutan tropis dan sungai jernih.",
      gambar: batuqBura
    },
    {
      nama: "Lamin Mancong",
      deskripsi: "Rumah adat Dayak Benuaq dengan nilai sejarah dan budaya.",
      gambar: lamin
    },
    {
      nama: "Kolam Renang TKP 99",
      deskripsi: "Tempat rekreasi keluarga dengan fasilitas lengkap.",
      gambar: tkp99
    }
  ];

  return (

    <div style={{ display: "flex" }}>

      {/* SIDEBAR ADMIN */}
      <SidebarAdmin
        show={showSidebar}
        setShow={setShowSidebar}
      />

      {/* CONTENT */}
      <div className="content-area" style={{ flex: 1 }}>

        <Header />

        <div className="container mt-4">

          <div className="row">

            {dataWisata.map((item, index) => (

              <div
                className="col-md-4 mb-4"
                key={index}
              >
                <CardWisata wisata={item} />
              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}