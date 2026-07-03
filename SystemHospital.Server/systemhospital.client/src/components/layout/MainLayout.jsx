import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

function MainLayout({ children }) {

    return (
        <div>
            <Navbar />
            <div className="d-flex">

                <Sidebar />

                <main
                    className="p-4 w-100"
                    style={{
                        minHeight: "90vh",
                        backgroundColor: "#f4f6f9"
                    }}
                >
                    {children}
                </main>

            </div>

            <Footer />

        </div>
    );
}

export default MainLayout;