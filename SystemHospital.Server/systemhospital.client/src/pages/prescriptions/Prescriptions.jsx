import { useEffect, useState } from "react";

import {
    getPrescriptions,
    createPrescription,
    deletePrescription
} from "../../services/PrescriptionService";

function Prescriptions() {

    const [prescriptions, setPrescriptions] = useState([]);

    const [prescription, setPrescription] = useState({
        patientId: "",
        medicineName: "",
        dosage: ""
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadPrescriptions();
    }, []);

    const loadPrescriptions = async () => {
        try {
            setLoading(true);
            const res = await getPrescriptions();
            setPrescriptions(res.data || []);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setPrescription({
            ...prescription,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await createPrescription({
                patientId: Number(prescription.patientId),
                medicineName: prescription.medicineName,
                dosage: prescription.dosage
            });

            setPrescription({
                patientId: "",
                medicineName: "",
                dosage: ""
            });

            loadPrescriptions();

        } catch (err) {
            console.log(err.response?.data || err.message);
            alert("Failed to add prescription");
        }
    };

    const handleDelete = async (id) => {
        try {
            await deletePrescription(id);
            loadPrescriptions();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="container mt-4">

            <h2 className="mb-4 fw-bold">Prescriptions</h2>

       
            <div className="card shadow border-0 p-3 mb-4">

                <form onSubmit={handleSubmit} className="row g-2">

                    <div className="col-md-4">
                        <input
                            type="number"
                            name="patientId"
                            value={prescription.patientId}
                            onChange={handleChange}
                            placeholder="Patient ID"
                            className="form-control"
                            required
                        />
                    </div>

                    <div className="col-md-4">
                        <input
                            type="text"
                            name="medicineName"
                            value={prescription.medicineName}
                            onChange={handleChange}
                            placeholder="Medicine Name"
                            className="form-control"
                            required
                        />
                    </div>

                    <div className="col-md-4">
                        <input
                            type="text"
                            name="dosage"
                            value={prescription.dosage}
                            onChange={handleChange}
                            placeholder="Dosage"
                            className="form-control"
                            required
                        />
                    </div>

                    <div className="col-2">
                        <button className="btn btn-primary w-100">
                            Add Prescription
                        </button>
                    </div>

                </form>

            </div>

           
            <div className="card shadow border-0 p-3">

                {loading ? (
                    <p className="text-center">Loading...</p>
                ) : (
                    <div className="table-responsive">

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>Patient ID</th>
                                    <th>Medicine</th>
                                    <th>Dosage</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {prescriptions.length > 0 ? (
                                    prescriptions.map(p => (
                                        <tr key={p.id}>
                                            <td>{p.id}</td>
                                            <td>{p.patientId}</td>
                                            <td>{p.medicineName}</td>
                                            <td>{p.dosage}</td>
                                            <td>
                                                <button
                                                    className="btn btn-outline-danger btn-sm"
                                                    onClick={() => handleDelete(p.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center">
                                            No prescriptions found
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

        </div>
    );
}

export default Prescriptions;