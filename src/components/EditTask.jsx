import * as Yup from "yup";
import { Formik, Form } from "formik";
import "bootstrap/dist/css/bootstrap.min.css";
import InputField from "./InputField.jsx";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import React, { useEffect } from "react";

function EditTask() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [initialTask, setInitialTask] = React.useState({
        title: "",
        description: "",
    });

    useEffect(() => {
        if (!id) return;
        const fetch = async () => {
            const res = await axios.get(`http://localhost:9000/v1/tasks/${id}`);
            if (res.data._id) {
                setInitialTask({
                    title: res.data.title,
                    description: res.data.description,
                });
            } else {
                alert("Failed to fetch task");
            }
        };
        fetch();
    }, [id]);

    const validationSchema = Yup.object({
        title: Yup.string()
            .required("Title is required")
            .min(3, "Title must be at least 3 characters long")
            .max(20, "Title must be at most 20 characters long"),
        description: Yup.string()
            .required("Description is required")
            .min(10, "Description must be at least 10 characters long")
            .max(100, "Description must be at most 100 characters long"),
    });

    const handleSubmit = async (values) => {
        const updatedTask = {
            id: id,
            title: values.title,
            description: values.description,
        };

        await axios
            .post(`http://localhost:9000/v1/update/${id}`, updatedTask, {
                headers: { "Content-Type": "application/json" },
            })
            .then((res) => {
                if (res.status === 200) {
                    navigate("/");
                } else {
                    alert("Failed to update task");
                }
            });
    };
    return (
        <div className="bg-white vh-100 py-5">
            <div className="py-5 d-flex justify-content-center align-items-center">
                <div
                    className="bg-light p-4 rounded-3 shadow "
                    style={{
                        width: "40rem",
                        height: "30rem",
                    }}
                >
                    <div className="col-md-6 offset-md-3">
                        <h2 className="text-center mb-4">Edit Task</h2>
                    </div>
                    <Formik
                        initialValues={initialTask}
                        enableReinitialize={true}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        {(formik) => (
                            <Form className="col-md-6 d-flex justify-content-center flex-column">
                                <InputField
                                    label="Title"
                                    name="title"
                                    value={formik.values.title}
                                    type="text"
                                    data-testid='title'
                                />
                                <InputField
                                    label="Description"
                                    name="description"
                                    value={formik.values.description}
                                    type="text"
                                    data-testid='description'
                                />
                                <div className="col-md-6 d-flex column-gap-3 pt-3 py-5">
                                    <button
                                        type="button"
                                        onClick={() => navigate("/")}
                                        className="btn btn-dark col-md-3"
                                        style={{ width: "17rem" }}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-dark col-md-3"
                                        style={{ width: "17rem" }}
                                        data-testid='edit-btn'
                                    >
                                        Edit Task
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </div >
    );
}

export default EditTask;
