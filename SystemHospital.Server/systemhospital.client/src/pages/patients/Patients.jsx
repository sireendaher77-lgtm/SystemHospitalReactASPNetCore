import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getPatients,
    deletePatient
} from "../../services/PatientService";

import axios from "../../api/axiosConfig";

function Patients() {

    const [patients, setPatients] = useState([]);
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        name: "",
        age: "",
        gender: "",
        phone: "",
        address: "",
        imageUrl: ""
    });

    useEffect(() => {
        loadPatients();
    }, []);

    const loadPatients = async () => {
        try {
            const res = await getPatients();
            setPatients(res.data || []);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setForm({
            name: "",
            age: "",
            gender: "",
            phone: "",
            address: "",
            imageUrl: ""
        });
        setEditingId(null);
    };

    const addPatient = async () => {
        try {
            if (!form.name || !form.age) {
                alert("Name and Age are required");
                return;
            }

            await axios.post("/Patients", {
                name: form.name,
                age: Number(form.age),
                gender: form.gender,
                phone: form.phone,
                address: form.address,
                imageUrl: form.imageUrl
            });

            resetForm();
            loadPatients();

        } catch (err) {
            console.log(err.response?.data || err.message);
            alert("Add failed");
        }
    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this patient?")) return;

        try {
            await deletePatient(id);
            loadPatients();
        } catch (err) {
            console.log(err);
        }
    };

    const startEdit = (p) => {
        setEditingId(p.id);

        setForm({
            name: p.name || "",
            age: p.age || "",
            gender: p.gender || "",
            phone: p.phone || "",
            address: p.address || "",
            imageUrl: p.imageUrl || ""
        });
    };

    const updatePatient = async () => {
        try {
            if (!editingId) return;

            await axios.put(`/Patients/${editingId}`, {
                id: editingId,
                name: form.name,
                age: Number(form.age),
                gender: form.gender,
                phone: form.phone,
                address: form.address,
                imageUrl: form.imageUrl
            });

            resetForm();
            loadPatients();

        } catch (err) {
            console.log(err.response?.data || err.message);
            alert("Update failed");
        }
    };

    const filtered = patients.filter(p =>
        p.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container-fluid mt-4">

            <div className="card p-3 mb-4 shadow-sm">

                <h5 className="mb-3">
                    {editingId ? "Update Patient" : "Add Patient"}
                </h5>

                <div className="row g-2">

                    <div className="col-md-2">
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Name"
                            className="form-control"
                        />
                    </div>

                    <div className="col-md-1">
                        <input
                            name="age"
                            value={form.age}
                            onChange={handleChange}
                            placeholder="Age"
                            className="form-control"
                        />
                    </div>

                    <div className="col-md-2">
                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            className="form-control"
                        >
                            <option value="">Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                        </select>
                    </div>

                    <div className="col-md-2">
                        <input
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="Phone"
                            className="form-control"
                        />
                    </div>

                    <div className="col-md-2">
                        <input
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Address"
                            className="form-control"
                        />
                    </div>

                    <div className="col-md-2">
                        <input
                            name="imageUrl"
                            value={form.imageUrl}
                            onChange={handleChange}
                            placeholder="Image URL"
                            className="form-control"
                        />
                    </div>

                    <div className="col-md-1 d-grid">

                        {editingId ? (
                            <button
                                className="btn btn-success"
                                onClick={updatePatient}
                            >
                                Update
                            </button>
                        ) : (
                            <button
                                className="btn btn-primary"
                                onClick={addPatient}
                            >
                                Add
                            </button>
                        )}

                    </div>

                </div>
            </div>


            <input
                className="form-control mb-3"
                placeholder="Search patient..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="card p-3 shadow-sm">

                <div className="table-responsive">

                    <table className="table table-hover align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Photo</th>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Gender</th>
                                <th>Phone</th>
                                <th>Address</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filtered.length > 0 ? (
                                filtered.map((p) => (
                                    <tr key={p.id}>

                                        <td>{p.id}</td>

                                        <td>
                                            <img
                                                src={p.imageUrl}
                                                alt="patient"
                                                width="60"
                                                height="60"
                                                className="rounded-circle border"
                                            />
                                        </td>

                                        <td>{p.name}</td>
                                        <td>{p.age}</td>
                                        <td>{p.gender}</td>
                                        <td>{p.phone}</td>
                                        <td>{p.address}</td>

                                        <td className="align-middle">
                                            <div className="d-flex gap-2">

                                                <Link
                                                    to={`/patients/${p.id}`}
                                                    className="btn btn-outline-info btn-sm"
                                                >
                                                    Details
                                                </Link>

                                                <button
                                                    className="btn btn-outline-warning btn-sm"
                                                    onClick={() => startEdit(p)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn btn-outline-danger btn-sm"
                                                    onClick={() => handleDelete(p.id)}
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="text-center text-muted">
                                        No patients found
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

export default Patients;