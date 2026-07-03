import { useEffect, useState } from "react";
import DoctorCard from "../../components/doctors/DoctorCard";

import {
    getDoctors,
    createDoctor,
    deleteDoctor,
    updateDoctor
} from "../../services/DoctorService";

function Doctors() {

    const [doctors, setDoctors] = useState([]);

    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const [doctor, setDoctor] = useState({
        name: "",
        specialty: "",
        phone: "",
        departmentId: 0,
        imagePath: ""
    });

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = async () => {
        try {
            const res = await getDoctors();
            setDoctors(res.data || []);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setDoctor({
            ...doctor,
            [name]: name === "departmentId" ? Number(value) : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (!doctor.name) {
                alert("Doctor name is required");
                return;
            }

            if (isEditing) {

                await updateDoctor(editId, doctor);

                setIsEditing(false);
                setEditId(null);

            } else {

                await createDoctor(doctor);
            }

            setDoctor({
                name: "",
                specialty: "",
                phone: "",
                departmentId: 0,
                imagePath: ""
            });

            loadDoctors();

        } catch (err) {
            console.log(err.response?.data || err.message);
            alert("Operation failed");
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteDoctor(id);
            loadDoctors();
        } catch (err) {
            console.log(err);
        }
    };

    const handleEdit = (doctorData) => {

        setDoctor({
            id: doctorData.id,
            name: doctorData.name,
            specialty: doctorData.specialty,
            phone: doctorData.phone,
            departmentId: doctorData.departmentId,
            imagePath: doctorData.imagePath || ""
        });

        setEditId(doctorData.id);
        setIsEditing(true);
    };

    return (
        <div className="container mt-4">

            <h2 className="mb-4 fw-bold">Doctors</h2>

            <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm border-0">

                <div className="row g-2">

                    <div className="col-md-3">
                        <input
                            className="form-control"
                            name="name"
                            value={doctor.name}
                            onChange={handleChange}
                            placeholder="Doctor Name"
                        />
                    </div>

                    <div className="col-md-3">
                        <input
                            className="form-control"
                            name="specialty"
                            value={doctor.specialty}
                            onChange={handleChange}
                            placeholder="Specialty"
                        />
                    </div>

                    <div className="col-md-2">
                        <input
                            className="form-control"
                            name="phone"
                            value={doctor.phone}
                            onChange={handleChange}
                            placeholder="Phone"
                        />
                    </div>

                    <div className="col-md-2">
                        <input
                            className="form-control"
                            name="departmentId"
                            type="number"
                            value={doctor.departmentId}
                            onChange={handleChange}
                            placeholder="Department ID"
                        />
                    </div>

                    <div className="col-md-2">
                        <input
                            className="form-control"
                            name="imagePath"
                            value={doctor.imagePath}
                            onChange={handleChange}
                            placeholder="Image URL"
                        />
                    </div>

                    <div className="col-md-2">
                        <button className={`btn w-100 ${isEditing ? "btn-success" : "btn-primary"}`}>
                            {isEditing ? "Update Doctor" : "Add Doctor"}
                        </button>
                    </div>

                </div>

            </form>

            <div className="row">

                {doctors.length > 0 ? (
                    doctors.map((d) => (
                        <div className="col-md-4 mb-3" key={d.id}>
                            <DoctorCard
                                doctor={d}
                                onDelete={handleDelete}
                                onEdit={handleEdit}
                            />
                        </div>
                    ))
                ) : (
                    <p className="text-center">No doctors found</p>
                )}

            </div>

        </div>
    );
}

export default Doctors;