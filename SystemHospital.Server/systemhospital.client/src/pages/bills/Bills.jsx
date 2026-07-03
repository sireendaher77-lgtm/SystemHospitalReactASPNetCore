import { useEffect, useState } from "react";

import {
    getBills,
    createBill,
    deleteBill,
    updateBill
} from "../../services/BillService";

function Bills() {

    const [bills, setBills] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [bill, setBill] = useState({
        patientId: "",
        amount: "",
        billDate: ""
    });

    useEffect(() => {
        loadBills();
    }, []);

    const loadBills = async () => {
        try {
            const res = await getBills();
            setBills(res.data || []);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setBill({
            ...bill,
            [name]: value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (editingId) {

                await updateBill(editingId, {
                    id: editingId,
                    patientId: Number(bill.patientId),
                    amount: Number(bill.amount),
                    billDate: bill.billDate
                });

                setEditingId(null);

            } else {

                await createBill({
                    patientId: Number(bill.patientId),
                    amount: Number(bill.amount),
                    billDate: bill.billDate
                });

            }

            resetForm();
            loadBills();

        } catch (err) {
            console.log(err.response?.data || err.message);
            alert("Failed to save bill");
        }
    };

    const handleDelete = async (id) => {
        try {
            if (!window.confirm("Delete this bill?")) return;

            await deleteBill(id);
            loadBills();

        } catch (err) {
            console.log(err);
        }
    };

    const handleEdit = (b) => {
        setEditingId(b.id);

        setBill({
            patientId: b.patientId,
            amount: b.amount,
            billDate: b.billDate?.split("T")[0]
        });
    };

    const resetForm = () => {
        setBill({
            patientId: "",
            amount: "",
            billDate: ""
        });
    };

    return (
        <div className="container mt-4">

            <h2 className="mb-4">Bills Management</h2>

            <div className="card shadow border-0 p-4 mb-4">

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-4 mb-3">
                            <input
                                type="number"
                                name="patientId"
                                className="form-control"
                                placeholder="Patient ID"
                                value={bill.patientId}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-4 mb-3">
                            <input
                                type="number"
                                name="amount"
                                className="form-control"
                                placeholder="Amount"
                                value={bill.amount}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-4 mb-3">
                            <input
                                type="date"
                                name="billDate"
                                className="form-control"
                                value={bill.billDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <button type="submit" className="btn btn-primary">
                        {editingId ? "Update Bill" : "Add Bill"}
                    </button>

                </form>

            </div>

            <div className="card shadow border-0">

                <div className="card-body">

                    <table className="table table-hover table-bordered align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Patient ID</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {bills.length > 0 ? (

                                bills.map((b) => (

                                    <tr key={b.id}>

                                        <td>{b.id}</td>
                                        <td>{b.patientId}</td>
                                        <td>${b.amount}</td>

                                        <td>
                                            {new Date(b.billDate).toLocaleDateString()}
                                        </td>

                                        <td className="d-flex gap-2">

                                            <button
                                                className="btn btn-outline-warning btn-sm"
                                                onClick={() => handleEdit(bill)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() => handleDelete(b.id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="5" className="text-center">
                                        No bills found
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

export default Bills;