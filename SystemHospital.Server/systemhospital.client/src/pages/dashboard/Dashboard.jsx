import { useEffect, useState } from "react";
import axios from "../../api/axiosConfig";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const [patientsCount, setPatientsCount] = useState(0);
    const [doctorsCount, setDoctorsCount] = useState(0);
    const [appointmentsCount, setAppointmentsCount] = useState(0);
    const [revenue, setRevenue] = useState(0);
    const [recentAppointments, setRecentAppointments] = useState([]);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const [patientsRes, doctorsRes, appointmentsRes, billsRes] =
                await Promise.all([
                    axios.get("/Patients"),
                    axios.get("/Doctors"),
                    axios.get("/Appointments"),
                    axios.get("/Bills")
                ]);

            const patients = patientsRes.data || [];
            const doctors = doctorsRes.data || [];
            const appointments = appointmentsRes.data || [];
            const bills = billsRes.data || [];

            setPatientsCount(patients.length);
            setDoctorsCount(doctors.length);
            setAppointmentsCount(appointments.length);

            const totalRevenue = bills.reduce(
                (sum, b) => sum + (b.amount || 0),
                0
            );

            setRevenue(totalRevenue);

            const sorted = [...appointments]
                .sort((a, b) =>
                    new Date(b.appointmentDate) - new Date(a.appointmentDate)
                )
                .slice(0, 5);

            setRecentAppointments(sorted);

        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="container-fluid">

            <div className="mb-4">
                <h2 className="fw-bold">Hospital Dashboard</h2>
                <p className="text-muted">Overview of system statistics</p>
            </div>

            <div className="row g-4">

                <div className="col-md-3">
                    <div className="card shadow border-0 p-3">
                        <h6 className="text-muted">Patients</h6>
                        <h3>{patientsCount}</h3>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow border-0 p-3">
                        <h6 className="text-muted">Doctors</h6>
                        <h3>{doctorsCount}</h3>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow border-0 p-3">
                        <h6 className="text-muted">Appointments</h6>
                        <h3>{appointmentsCount}</h3>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow border-0 p-3">
                        <h6 className="text-muted">Revenue</h6>
                        <h3>${revenue}</h3>
                    </div>
                </div>

            </div>

            <div className="row mt-4 g-4">

                <div className="col-md-8">

                    <div className="card shadow border-0 p-3">

                        <h5 className="mb-3">Recent Appointments</h5>

                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead className="table-light">
                                    <tr>
                                        <th>Patient</th>
                                        <th>Doctor</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentAppointments.length > 0 ? (
                                        recentAppointments.map((a) => (
                                            <tr key={a.id}>
                                                <td>{a.patient?.name || a.patientId}</td>
                                                <td>{a.doctor?.name || a.doctorId}</td>
                                                <td>
                                                    {a.appointmentDate
                                                        ? new Date(a.appointmentDate).toLocaleString()
                                                        : "N/A"}
                                                </td>
                                                <td>
                                                    <span className="badge bg-warning text-dark">
                                                        {a.status || "Pending"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center text-muted">
                                                No appointments found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>

                            </table>

                        </div>

                    </div>
                </div>

                <div className="col-md-4">

                    <div className="card shadow border-0 p-3">

                        <h5 className="mb-3">Quick Actions</h5>

                        <button onClick={() => navigate("/patients")} className="btn btn-primary mb-2 w-100">
                            Patients
                        </button>

                        <button onClick={() => navigate("/doctors")} className="btn btn-success mb-2 w-100">
                            Doctors
                        </button>

                        <button onClick={() => navigate("/appointments")} className="btn btn-warning mb-2 w-100">
                            Appointments
                        </button>

                        <button onClick={() => navigate("/bills")} className="btn btn-info w-100">
                            Bills
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;