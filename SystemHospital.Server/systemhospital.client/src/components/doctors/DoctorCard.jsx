function DoctorCard({ doctor, onDelete, onEdit }) {
    return (
        <div className="card shadow border-0 h-100">

            <img
                src={doctor.imagePath}
                className="card-img-top"
                alt="doctor"
                style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body">

                <h4 className="fw-bold">Dr. {doctor.name}</h4>

                <p className="mb-1">
                    <b>Specialty:</b> {doctor.specialty || "N/A"}
                </p>

                <p className="mb-1">
                    <b>Phone:</b> {doctor.phone || "N/A"}
                </p>

                <p className="mb-3">
                    <b>Department ID:</b> {doctor.departmentId || "N/A"}
                </p>

                <div className="d-flex gap-2">

                    <button
                        className="btn btn-outline-warning btn-sm w-50"
                        onClick={() => onEdit(doctor)}
                    >
                        Edit
                    </button>

                    <button
                        className="btn btn-outline-danger btn-sm w-50"
                        onClick={() => onDelete(doctor.id)}
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
}

export default DoctorCard;