import { useEffect, useState } from "react";

import {
    getAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment
} from "../../services/AppointmentService";

import { getPatients } from "../../services/PatientService";
import { getDoctors } from "../../services/DoctorService";

function Appointments() {

    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [searchId, setSearchId] = useState("");

    const [editId, setEditId] = useState(null);

    const [appointment, setAppointment] = useState({
        patientId: "",
        doctorId: "",
        appointmentDate: "",
        status: "Pending"
    });

    useEffect(() => {
        loadAppointments();
        loadPatients();
        loadDoctors();
    }, []);

    const loadAppointments = async () => {
        const res = await getAppointments();
        setAppointments(res.data || []);
    };

    const loadPatients = async () => {
        const res = await getPatients();
        setPatients(res.data || []);
    };

    const loadDoctors = async () => {
        const res = await getDoctors();
        setDoctors(res.data || []);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setAppointment({
            ...appointment,
            [name]: name === "patientId" || name === "doctorId"
                ? Number(value)
                : value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (!appointment.patientId || !appointment.doctorId) {
                alert("Select patient and doctor");
                return;
            }

            if (editId) {
                await updateAppointment(editId, {
                    id: editId,
                    ...appointment
                });
            } else {
                await createAppointment(appointment);
            }

            setAppointment({
                patientId: "",
                doctorId: "",
                appointmentDate: "",
                status: "Pending"
            });

            setEditId(null);
            loadAppointments();

        } catch (err) {
            console.log(err.response?.data || err.message);
        }
    };

    const handleEdit = (a) => {
        setEditId(a.id);

        setAppointment({
            patientId: a.patientId,
            doctorId: a.doctorId,
            appointmentDate: a.appointmentDate?.slice(0, 16) || "",
            status: a.status
        });
    };

    const handleDelete = async (id) => {
        await deleteAppointment(id);
        loadAppointments();
    };

    const filtered = appointments.filter(a =>
        searchId === "" ? true : a.id === Number(searchId)
    );

    return (
        <div className="container mt-4">

            <h2 className="mb-4">Appointments</h2>

         
            <div className="card shadow p-4 mb-4">

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <select
                                name="patientId"
                                className="form-control"
                                value={appointment.patientId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Patient</option>
                                {patients.map(p => (
                                    <option key={p.id} value={p.id}>
                                        {p.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <select
                                name="doctorId"
                                className="form-control"
                                value={appointment.doctorId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Doctor</option>
                                {doctors.map(d => (
                                    <option key={d.id} value={d.id}>
                                        {d.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                type="datetime-local"
                                name="appointmentDate"
                                className="form-control"
                                value={appointment.appointmentDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <select
                                name="status"
                                className="form-control"
                                value={appointment.status}
                                onChange={handleChange}
                            >
                                <option value="Pending">Pending</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>

                    </div>

                    <button className="btn btn-primary">
                        {editId ? "Update Appointment" : "Add Appointment"}
                    </button>

                </form>

            </div>

            <input
                className="form-control mb-3"
                placeholder="Search by Appointment ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
            />

           
            <div className="card shadow">

                <div className="card-body">

                    <table className="table table-hover table-bordered">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filtered.length > 0 ? filtered.map(a => (
                                <tr key={a.id}>
                                    <td>{a.id}</td>
                                    <td>{a.patientId}</td>
                                    <td>{a.doctorId}</td>
                                    <td>{new Date(a.appointmentDate).toLocaleString()}</td>
                                    <td>{a.status}</td>

                                    <td className="d-flex gap-2">
                                        <button
                                            className="btn btn-outline-warning btn-sm"
                                            onClick={() => handleEdit(a)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() => handleDelete(a.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="text-center">
                                        No appointments found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>
            </div>

        </div>
    );
}

export default Appointments;