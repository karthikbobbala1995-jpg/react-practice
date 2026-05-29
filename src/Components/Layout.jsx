import { useContext } from "react";
import { Link, Outlet } from "react-router-dom";
import ProductContext from "../Context/productContext";

function Layout() {
    const productContext = useContext(ProductContext);
    console.log(productContext.productResponse.length)

    const styles = {
        header: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '15px 30px',
            backgroundColor: '#2563eb',
            color: 'white'
        },

        logo: {
            fontSize: '22px',
            fontWeight: 'bold'
        },

        nav: {
            display: 'flex',
            gap: '20px',
            alignItems: 'center'
        },

        link: {
            color: 'white',
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: '500'
        },

        cart: {
            backgroundColor: 'white',
            color: '#2563eb',
            padding: '8px 15px',
            borderRadius: '8px',
            fontWeight: 'bold'
        },

        content: {
            padding: '20px'
        }
    };

    return (
        <>
            <header style={styles.header}>

                <div style={styles.logo}>
                    My Store
                </div>

                <nav style={styles.nav}>

                    <Link to="/" style={styles.link}>
                        Dashboard
                    </Link>

                 

                    <div style={styles.cart}>
                        <Link to="/cart">
                                                Cart ({productContext.productResponse.length})
</Link>
                    </div>

                </nav>

            </header>

            <div style={styles.content}>
                <Outlet />
            </div>
        </>
    )
}

export default Layout;