import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getPatientById } from "../../services/PatientService";
import { getBills } from "../../services/BillService";
import { getPrescriptions } from "../../services/PrescriptionService";

function PatientDetails() {

    const { id } = useParams();

    const [patient, setPatient] = useState(null);
    const [bills, setBills] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            setLoading(true);

            const patientRes = await getPatientById(id);
            const billsRes = await getBills();
            const prescriptionsRes = await getPrescriptions();

            setPatient(patientRes.data);

            setBills(
                (billsRes.data || []).filter(
                    (b) => b.patientId === Number(id)
                )
            );

            setPrescriptions(
                (prescriptionsRes.data || []).filter(
                    (p) => p.patientId === Number(id)
                )
            );

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading)
        return <h3 className="text-center mt-5">Loading...</h3>;

    if (!patient)
        return <h3 className="text-center mt-5">Patient not found</h3>;

    return (
        <div className="container mt-4">

            <div className="card shadow p-4 mb-4">

                <div className="d-flex align-items-center">

                    <img
                        src={patient.imageUrl}
                        alt={patient.name}
                        width="120"
                        height="120"
                        className="rounded-circle me-4 border"
                    />

                    <div>
                        <h2 className="mb-2">{patient.name}</h2>

                        <p><b>Age:</b> {patient.age}</p>
                        <p><b>Gender:</b> {patient.gender}</p>
                        <p><b>Phone:</b> {patient.phone}</p>
                        <p><b>Address:</b> {patient.address}</p>
                    </div>

                </div>

            </div>

            <div className="card shadow p-4 mb-4">

                <h4 className="mb-3">Bills</h4>

                <table className="table table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {bills.length > 0 ? (
                            bills.map((b) => (
                                <tr key={b.id}>
                                    <td>{b.id}</td>
                                    <td>{b.amount}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="2" className="text-center text-muted">
                                    No Bills Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

            </div>

            <div className="card shadow p-4">

                <h4 className="mb-3">Prescriptions</h4>

                <table className="table table-hover">

                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Medicine</th>
                            <th>Dosage</th>
                        </tr>
                    </thead>

                    <tbody>

                        {prescriptions.length > 0 ? (
                            prescriptions.map((p) => (
                                <tr key={p.id}>
                                    <td>{p.id}</td>
                                    <td>{p.medicineName}</td>
                                    <td>{p.dosage}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="text-center text-muted">
                                    No Prescriptions Found
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default PatientDetails;