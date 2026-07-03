import { useEffect, useState } from "react";
import { getDoctors } from "../services/DoctorService";
import { getDepartments } from "../services/DepartmentService";

function Home() {

    const [doctors, setDoctors] = useState([]);
    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const doctorsRes = await getDoctors();
            const departmentsRes = await getDepartments();

            setDoctors(doctorsRes.data || []);
            setDepartments(departmentsRes.data || []);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>

            <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow sticky-top">

                <div className="container">

                    <span className="navbar-brand fw-bold fs-3">
                        Hospital Care
                    </span>

                    <div className="ms-auto">

                        <div className="d-flex gap-2">

                            <a
                                href="#home"
                                className="btn btn-light"
                            >
                                Home
                            </a>

                            <a
                                href="#departments"
                                className="btn btn-outline-light"
                            >
                                Departments
                            </a>

                            <a
                                href="#doctors"
                                className="btn btn-outline-light"
                            >
                                Doctors
                            </a>


                            <a
                                href="#about"
                                className="btn btn-outline-light"
                            >
                                About
                            </a>

                            <a
                                href="#contact"
                                className="btn btn-outline-light"
                            >
                                Contact
                            </a>

                        </div>

                    </div>

                </div>

            </nav>

            <section
                id="home"
                className="bg-light py-5"
            >

                <div className="container">

                    <div className="row align-items-center">

                        <div className="col-md-6">

                            <h1 className="display-3 fw-bold mb-3">
                                Your Health Is Our Priority
                            </h1>

                            <p className="lead text-muted">

                                Providing exceptional healthcare services,
                                experienced doctors, modern facilities,
                                and compassionate patient care.

                            </p>

                        </div>

                        <div className="col-md-6 text-center">

                            <img
                                src="/images/Hospital1.jpg"
                                alt="Hospital"
                                className="img-fluid rounded shadow"
                            />

                        </div>

                    </div>

                </div>

            </section>

            <section id="departments" className="container py-5">

                <h2 className="text-center mb-5 fw-bold">
                    Our Departments
                </h2>

                <div className="row">

                    {departments.map((department) => (

                        <div className="col-md-3 mb-6" key={department.id}>

                            <div className="card shadow border-0 h-100 text-center p-3">

                                <div className="card-body p-4">

                                    <h4 className="text-primary">
                                        {department.name}
                                    </h4>

                                    <p className="text-muted small mt-2">
                                        {department.details || "Specialized medical services provided by experienced staff."}
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            <section id="doctors" className="bg-light py-5">

                <div className="container">

                    <h2 className="text-center mb-5 fw-bold">
                        Our Doctors
                    </h2>

                    <div className="row">

                        {doctors.map((doctor) => (

                            <div className="col-md-4 mb-4" key={doctor.id}>

                                <div className="card shadow border-0 h-100 text-center p-3">

                                    <img
                                        src={doctor.imagePath}
                                        alt={doctor.name}
                                        className="rounded-circle mx-auto mb-3"
                                        style={{
                                            width: "110px",
                                            height: "110px",
                                            objectFit: "cover",
                                            border: "3px solid #0d6efd"
                                        }}
                                    />

                                    <h4 className="fw-bold">
                                        Dr. {doctor.name}
                                    </h4>

                                    <p className="text-primary mb-1 fw-semibold">
                                        {doctor.specialty}
                                    </p>

                                    <p className="text-muted small">
                                        {doctor.phone}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            <section id="about" className="container py-5">

                <div className="card shadow border-0 p-5">

                    <h2 className="text-center fw-bold mb-4">
                        About Our Hospital
                    </h2>

                    <p className="text-center text-muted fs-5 mb-5">
                        We are committed to delivering high-quality healthcare services
                        with advanced technology and a patient-first approach.
                    </p>

                    <div className="row text-center">

                        <div className="col-md-4">
                            <h3 className="text-primary fw-bold">24/7</h3>
                            <p className="text-muted">Emergency Care</p>
                        </div>

                        <div className="col-md-4">
                            <h3 className="text-primary fw-bold">100+</h3>
                            <p className="text-muted">Medical Staff</p>
                        </div>

                        <div className="col-md-4">
                            <h3 className="text-primary fw-bold">5 stars</h3>
                            <p className="text-muted">Patient Satisfaction</p>
                        </div>

                    </div>

                </div>

            </section>

           
            <section id="contact" className="bg-primary text-white py-5">

                <div className="container text-center">

                    <h2 className="mb-4 fw-bold">
                        Contact Us
                    </h2>

                    <p>Phone: +961 XX XXX XXX</p>
                    <p>Email: hospital@example.com</p>
                    <p>Beirut, Lebanon</p>

                </div>

            </section>

        </div>
    );
}

export default Home;