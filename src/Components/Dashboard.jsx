import React, { useContext } from 'react'
import ProductContext from '../Context/productContext'

const Dashboard = () => {

    const productContext = useContext(ProductContext);

    console.log('[Dashboard]', productContext)

    const products = [
        { name: 'Nokia', price: '20000', isAvailable: true },
        { name: 'Samsung', price: '30000', isAvailable: true },
        { name: 'Realme', price: '30000', isAvailable: false },
    ]

    const handleAddToCart = (item) => {
             productContext.setProductResponse((prev)=> [...prev,item])
    }
    return (
        <div
            style={{
                padding: '30px',
                backgroundColor: '#f4f6f9',
                minHeight: '100vh'
            }}
        >

            <h1
                style={{
                    textAlign: 'center',
                    marginBottom: '30px',
                    color: '#333'
                }}
            >
                Product Dashboard
            </h1>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
                    gap: '20px'
                }}
            >

                {
                    products.map((item, key) => {
                        return (
                            <div
                                key={key}
                                style={{
                                    backgroundColor: '#fff',
                                    borderRadius: '12px',
                                    padding: '20px',
                                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                                    transition: '0.3s'
                                }}
                            >

                                <div
                                    style={{
                                        width: '100%',
                                        height: '150px',
                                        backgroundColor: '#e5e7eb',
                                        borderRadius: '10px',
                                        marginBottom: '15px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '18px',
                                        color: '#555'
                                    }}
                                >
                                    Mobile Image
                                </div>

                                <h2
                                    style={{
                                        margin: '0',
                                        color: '#222'
                                    }}
                                >
                                    {item.name}
                                </h2>

                                <p
                                    style={{
                                        fontSize: '20px',
                                        fontWeight: 'bold',
                                        color: '#0f766e',
                                        margin: '10px 0'
                                    }}
                                >
                                    ₹ {item.price}
                                </p>

                                <p
                                    style={{
                                        color: item.isAvailable ? 'green' : 'red',
                                        fontWeight: '600'
                                    }}
                                >
                                    {
                                        item.isAvailable
                                            ? 'Available'
                                            : 'Out Of Stock'
                                    }
                                </p>

                                <button
                                    disabled={!item.isAvailable}
                                    onClick={()=>handleAddToCart(item)}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        border: 'none',
                                        borderRadius: '8px',
                                        backgroundColor: item.isAvailable
                                            ? '#2563eb'
                                            : '#9ca3af',
                                        color: '#fff',
                                        cursor: item.isAvailable
                                            ? 'pointer'
                                            : 'not-allowed',
                                        marginTop: '10px'
                                    }}
                                >
                                    Add To Cart
                                </button>

                            </div>
                        )
                    })
                }

            </div>

        </div>
    )
}

export default Dashboard