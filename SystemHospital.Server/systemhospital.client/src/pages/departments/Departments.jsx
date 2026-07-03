import { useEffect, useState } from "react";

import {
    getDepartments,
    createDepartment,
    deleteDepartment
} from "../../services/DepartmentService";

function Departments() {

    const [departments, setDepartments] = useState([]);

    const [department, setDepartment] = useState({
        name: "",
        details: ""
    });

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {
        try {
            const res = await getDepartments();
            setDepartments(res.data || []);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setDepartment({
            ...department,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await createDepartment(department);

            setDepartment({
                name: "",
                details: ""
            });

            loadDepartments();

        } catch (err) {
            console.log(err.response?.data || err.message);
            alert("Failed to add department");
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteDepartment(id);
            loadDepartments();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="container mt-4">

            <h2 className="mb-4 fw-bold">Departments</h2>

            <div className="card shadow border-0 p-4 mb-4">

                <form onSubmit={handleSubmit}>

                    <div className="row g-2">

                        <div className="col-md-6">
                            <input
                                type="text"
                                name="name"
                                placeholder="Department Name"
                                className="form-control"
                                value={department.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <input
                                type="text"
                                name="details"
                                placeholder="Department Details"
                                className="form-control"
                                value={department.details}
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <button className="btn btn-primary mt-3 px-4">
                        Add Department
                    </button>

                </form>

            </div>

            <div className="row g-4">

                {departments.length > 0 ? (
                    departments.map((d) => (
                        <div className="col-md-4" key={d.id}>

                            <div className="card shadow border-0 h-100">

                                <img
                                    src="/images/hospital.jpg"
                                    className="card-img-top"
                                    alt="department"
                                    style={{
                                        height: "200px",
                                        objectFit: "cover"
                                    }}
                                />

                                <div className="card-body">

                                    <h4 className="fw-bold">{d.name}</h4>

                                    <p className="text-muted">
                                        {d.details || "No details provided"}
                                    </p>

                                    <button
                                        className="btn btn-outline-danger btn-sm"
                                        onClick={() => handleDelete(d.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))
                ) : (
                    <p className="text-center">No departments found</p>
                )}

            </div>

        </div>
    );
}

export default Departments;