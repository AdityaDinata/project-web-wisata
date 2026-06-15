export default function CardWisata({ wisata }) {
  return (
    <div className="card shadow-sm h-100">

      <img
        src={wisata.gambar}
        className="card-img-top"
        alt={wisata.nama}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{wisata.nama}</h5>

        <p className="card-text" style={{ flexGrow: 1 }}>
          {wisata.deskripsi}
        </p>

        <button className="btn btn-primary mt-auto">
          Lihat Detail
        </button>
      </div>

    </div>
  );
}