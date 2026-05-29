import React, { useContext, useState } from 'react'
import UserContext from '../Context/UserContext'
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const storeUserInfo = useContext(UserContext);
    const navigate = useNavigate();
    const [formValues, setformValues] = useState({
        userName: 'admin',
        password: '1234',
        role: 'Admin',
        isLogged:true
    })
    const styles = {

        container: {
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#f3f4f6'
        },

        card: {
            width: '350px',
            backgroundColor: '#fff',
            padding: '30px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        },

        heading: {
            textAlign: 'center',
            marginBottom: '25px',
            color: '#111827'
        },

        fieldContainer: {
            display: 'flex',
            flexDirection: 'column',
            marginBottom: '20px'
        },

        label: {
            marginBottom: '8px',
            fontWeight: '600',
            color: '#374151'
        },

        input: {
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #d1d5db',
            outline: 'none',
            fontSize: '15px'
        },

        button: {
            width: '100%',
            padding: '12px',
            border: 'none',
            borderRadius: '8px',
            backgroundColor: '#2563eb',
            color: '#fff',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
        },

        footerText: {
            textAlign: 'center',
            marginTop: '15px',
            color: '#6b7280',
            fontSize: '14px'
        }
    }

    const handleInputChange = (e) => {
            const { name, value } = e.target;
            setformValues((prev)=>({
                ...prev,
                [name]:value
            }))
    }
    const handleSubmit = (e) => {
   console.log(formValues);
      storeUserInfo.setUserInfo(formValues)
         navigate('/cart');

    }
    return (
        <div style={styles.container}>

            <div style={styles.card}>

                <h2 style={styles.heading}>
                    Login
                </h2>

                <div style={styles.fieldContainer}>
                    <label style={styles.label}>
                        User Name
                    </label>

                    <input
                        type='text'
                        value={formValues.userName}
                        name='userName'
                        onChange={handleInputChange}
                        placeholder='Enter User Name'
                        style={styles.input}
                    />
                </div>

                <div style={styles.fieldContainer}>
                    <label style={styles.label}>
                        Password
                    </label>

                    <input
                        type='password'
                        value={formValues.password}
                        name='password'
                        onChange={handleInputChange}
                        placeholder='Enter Password'
                        style={styles.input}
                    />
                </div>
                <div
                    style={{
                        display: 'flex',
                        gap: '20px',
                        alignItems: 'center',
                        marginBottom: '20px'
                    }}
                >

                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <label>Admin</label>
                        <input
                            type='radio'
                            name='role'
                            value='Admin'
                            checked={formValues.role === 'Admin'}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <label>User</label>

                        <input
                            type='radio'
                            name='role'
                            value='User'
                            checked={formValues.role === 'User'}
                            onChange={handleInputChange}
                        />
                    </div>

                </div>
                <button style={styles.button} onClick={handleSubmit}>
                    Submit
                </button>

                <p style={styles.footerText}>
                    Welcome Back 👋
                </p>

            </div>

        </div>
    )
}

export default Login