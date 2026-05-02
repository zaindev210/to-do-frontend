import * as  Yup from 'yup';
import { Formik, Form } from 'formik'
import 'bootstrap/dist/css/bootstrap.min.css';
import InputField from './InputField.jsx';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddTasks() {
    const navigate = useNavigate()
    const validationSchema = Yup.object({
        title: Yup
            .string()
            .required('Title is required')
            .min(3, 'Title must be at least 3 characters long')
            .max(20, 'Title must be at most 20 characters long'),
        description: Yup
            .string()
            .required('Description is required')
            .min(10, 'Description must be at least 10 characters long')
            .max(100, 'Description must be at most 100 characters long')
    })

    const handleSubmit = async (values) => {
        const newTask = {
            title: values.title,
            description: values.description
        }

        await axios.post(`http://localhost:9000/v1/add`, newTask, {
            headers: { "Content-Type": "application/json" },
        })
            .then(data => {
                if (data.data.success) {
                    navigate('/');
                } else {
                    alert('Failed to add task');
                }
            });

    }
    return (
        <div className='bg-white vh-100 py-5'>
            <div className='py-5 d-flex justify-content-center align-items-center'>
                <div className='bg-light p-4 rounded-3 shadow '
                    style={{
                        width: '40rem',
                        height: '30rem'
                    }}>
                    <div className='col-md-6 offset-md-3'>
                        <h2 className='text-center mb-4'>Add Task</h2>
                    </div>
                    <Formik initialValues={{
                        title: '',
                        description: ''
                    }}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        {() => (
                            <Form className='col-md-6 d-flex justify-content-center flex-column'>
                                <InputField data-testid='title' label='Title' name='title' type='text' />
                                <InputField data-testid='description' label='Description' name='description' type='text' />
                                <div className='col-md-6 d-flex column-gap-3 pt-3 py-5'>
                                    <button type='button'
                                        onClick={() => navigate('/')}
                                        className='btn btn-dark col-md-3'
                                        style={{ width: "17rem" }}
                                    >Cancel</button>
                                    <button type='submit'
                                        data-testid='add-btn'
                                        className='btn btn-dark col-md-3'
                                        style={{ width: "17rem" }}
                                    >Add Task</button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </div >
    )
}

export default AddTasks     