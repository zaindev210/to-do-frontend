import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Button, Alert, Spinner } from "react-bootstrap";
import axios from "axios";

function Home() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function getTasks() {
        try {
            setLoading(true);
            setError(null);
            const response = await axios.get(`http://localhost:9000/v1/tasks-api`, {
                headers: { "Content-Type": "application/json" },
            });
            if (response.status === 200) {
                const reversedData = [...response.data].reverse()
                setTasks(reversedData);
                setError(null);
            } else {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        } catch (err) {
            setError(err.message);
            console.error("Error fetching tasks:", err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getTasks();
    }, []);

    async function handleDelete(id) {
        if (!id) {
            setError("Invalid task ID");
            return;
        }
        const isConfirmed = window.confirm('Are you sure you want to delete this task?');

        if (isConfirmed) {
            await axios.delete(`http://localhost:9000/v1/delete/${id}`, {
                headers: { "Content-Type": "application/json" },
            }).catch((err) => {
                setError(err.message);
                console.error("Error deleting task:", err);
            });
            getTasks();
        }
    }

    if (loading) {
        return (
            <Container className="text-center py-5">
                <Spinner animation="border" variant="dark" />
                <p className="mt-2">Loading tasks...</p>
            </Container>
        );
    }
    return (
        <div className="bg-light min-vh-100">
            <div className="container py-5">
                <h1 className="text-center mb-4">Task Manager</h1>
                {tasks.length > 0 ? (
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                        {tasks.map((task) => (
                            <div className="col" key={task._id}>
                                <div className="card h-100 shadow-sm">
                                    <div className="card-body d-flex flex-column">
                                        <h5 className="card-title" data-testid={task.title}>{task.title}</h5>
                                        <p className="card-text flex-grow-1" data-testid={task.description} >
                                            {task.description || "No description provided"}
                                        </p>
                                        <div className="mt-3 d-flex justify-content-end">
                                            <Link
                                                to={`/updateTasks/${task._id}`}
                                                className="btn btn-outline-primary me-2"
                                                data-testid={task.title + '-edit-btn'}
                                            >
                                                Edit
                                            </Link>
                                            <Button
                                                variant="outline-danger"
                                                data-testid="del-btn"
                                                onClick={() => handleDelete(task._id)}
                                                data-testid={task.title + '-delete-btn'}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="alert alert-warning text-center" role="alert">
                        <h4 className="alert-heading">No tasks found!</h4>
                        <p>Please add some tasks to your collection.</p>
                    </div>
                )}
                {error && (
                    <Alert variant="danger" className="mt-4">
                        {error}
                    </Alert>
                )}

                <div className="text-center mt-5">
                    <Link to="/addTasks" className="btn btn-dark btn-lg">
                        Add New Task
                    </Link>
                </div>
            </div>
        </div >
    );
}

export default Home;
