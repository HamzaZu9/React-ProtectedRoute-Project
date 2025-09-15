export default function Home() {
    return (
        <div className="home">
            {/* Big welcome heading */}
            <h1>Welcome to the User Management App</h1>

            {/* Short description */}
            <p>
                This app helps you manage users easily. You can view all users, add new
                ones, and secure everything with authentication.
            </p>

            {/* A simple grid with 3 features */}
            <div className="features">
                <div className="feature-card">
                    <h2>👥 Manage Users</h2>
                    <p>View all registered users in one place, neatly organized.</p>
                </div>
                <div className="feature-card">
                    <h2>➕ Add New Users</h2>
                    <p>Easily add new users with just a few clicks.</p>
                </div>
                <div className="feature-card">
                    <h2>🔒 Secure Access</h2>
                    <p>Only logged-in users can access sensitive pages.</p>
                </div>
            </div>
        </div>
    );
}
