import { ErrorMessage, useField } from 'formik'
import React from 'react'

function InputField({ label, ...props }) {
    const [field, meta] = useField(props)

    return (
        <div className='mb-2 py-3'
            style={{ width: '35rem' }}>
            <label
                htmlFor={field.name}
                className='form-label fw-bold'
            >
                {label}:
            </label>
            <input
                className={`form-control ${meta.touched && meta.error ? 'is-invalid' : ''}`}
                {...field}
                {...props}
                autoComplete='off'
            />
            <ErrorMessage component='div' name={field.name} className='invalid-feedback' />
        </div>
    )
}

export default InputField