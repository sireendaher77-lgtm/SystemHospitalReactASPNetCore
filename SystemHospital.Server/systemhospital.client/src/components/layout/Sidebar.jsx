import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <div
            className="bg-dark text-white p-3"
            style={{ width: "250px", minHeight: "100vh" }}
        >

            <h3 className="mb-4 text-center">Hospital</h3>

            <ul className="nav flex-column">

                <li className="nav-item mb-2">
                    <Link to="/dashboard" className="nav-link text-white">
                        Dashboard
                    </Link>
                </li>

                <li className="nav-item mb-2">
                    <Link to="/patients" className="nav-link text-white">
                        Patients
                    </Link>
                </li>

                <li className="nav-item mb-2">
                    <Link to="/doctors" className="nav-link text-white">
                        Doctors
                    </Link>
                </li>

                <li className="nav-item mb-2">
                    <Link to="/appointments" className="nav-link text-white">
                        Appointments
                    </Link>
                </li>

                <li className="nav-item mb-2">
                    <Link to="/departments" className="nav-link text-white">
                        Departments
                    </Link>
                </li>

                <li className="nav-item mb-2">
                    <Link to="/bills" className="nav-link text-white">
                        Bills
                    </Link>
                </li>

                <li className="nav-item">
                    <Link to="/prescriptions" className="nav-link text-white">
                        Prescriptions
                    </Link>
                </li>

            </ul>

        </div>
    );
}

export default Sidebar;