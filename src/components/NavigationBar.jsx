import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const NavigationBar = () => {
    const location = useLocation();

    return (
        <nav className="navbar navbar-dark bg-dark shadow-lg px-4">
            <div className="container-fluid">
                <Link
                    className="navbar-brand fs-3 fw-bold"
                    to="/"
                    style={{
                        cursor: 'pointer'
                    }}
                >
                    Task Manager
                </Link>

                <ul className="navbar-nav flex-row gap-3">
                    <li className="nav-item">
                        <Link
                            className={`nav-link px-3 py-2 rounded ${location.pathname === "/" ? "active text-primary" : "text-white"}`}
                            to="/"
                            style={{
                                fontWeight: '500',
                                transition: 'all 0.2s',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                if (!e.target.classList.contains('active')) {
                                    e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!e.target.classList.contains('active')) {
                                    e.target.style.backgroundColor = 'transparent';
                                }
                            }}
                        >
                            Home
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link
                            data-testid="add-task"
                            className={`nav-link px-3 py-2 rounded ${location.pathname === "/add-tasks" ? "active text-primary" : "text-white"}`}
                            to="/addTasks"
                            style={{
                                fontWeight: '500',
                                transition: 'all 0.2s',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                if (!e.target.classList.contains('active')) {
                                    e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!e.target.classList.contains('active')) {
                                    e.target.style.backgroundColor = 'transparent';
                                }
                            }}
                        >
                            Add Tasks
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default NavigationBar;