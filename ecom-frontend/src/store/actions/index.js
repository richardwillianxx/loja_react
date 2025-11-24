import api from "../../api/api"

export const fetchProducts = (queryString) => async(dispatch) => {
    try {
        dispatch({type: "IS_FETCHING"});
        const { data } = await api.get(`/public/products?${queryString}`);
        dispatch({
            type: "FETCH_PRODUCTS",
            payload: data.content, 
            pageNumber: data.pageNumber,
            pageSize: data.pageSize,
            totalElements: data.totalElements,
            totalPages: data.totalPages,
            lastPage: data.lastPage
        })
        dispatch({type: "IS_SUCCESS"});
    } catch (error) {
        console.log(error)
        dispatch({
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch products"
        });
    }
}

export const fetchCategories = () => async (dispatch) => {
    try {
        dispatch({ type: "CATEGORY_LOADER" });
        const { data } = await api.get(`/public/categories`);
        dispatch({
            type: "FETCH_CATEGORIES",
            payload: data.content,
            pageNumber: data.pageNumber,
            pageSize: data.pageSize,
            totalElements: data.totalElements,
            totalPages: data.totalPages,
            lastPage: data.lastPage,
        });
        dispatch({ type: "IS_ERROR" });
    } catch (error) {
        console.log(error);
        dispatch({ 
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to fetch categories",
         });
    }
};

export const addToCart = (data, qty = 1, toast) => 
    (dispatch, getState) => {
        // console.log(getState()); //verificando o state global
        const { products } = getState().products;
        const getProduct = products.find(
            (item) => item.productId === data.productId
        );

        // vendo se tem estoque
        const isQuantityExist = getProduct.quantity >= qty;

        // If in stock -> add
        if (isQuantityExist) {
            dispatch({ type: "ADD_CART", payload: {...data, quantity: qty}});
            toast.success(`${data?.productName} added to the cart`);
            localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
        } else {
            toast.error("Out of stock");
        }
};


export const authenticateSignInUser 
    = (sendData, toast, reset, navigate, setLoader) => async (dispatch) => {
        try {            
            // Aqui fariamos a chamada da api 
            // const { data } = await api.post("/auth/signin", sendData);
            
            console.log("Login attempt with:", sendData);
            
            // Simulando delay da API
            await new Promise(resolve => setTimeout(resolve, 500));

            let mockUser;
            if (sendData.username === "admin") {
                mockUser = {
                    id: 2,
                    username: "admin",
                    email: "admin@example.com",
                    roles: ["ROLE_ADMIN"],
                    token: "mock-jwt-token-admin"
                };
            } else {
                mockUser = {
                    id: 1,
                    username: sendData.username,
                    email: `${sendData.username}@example.com`,
                    roles: ["ROLE_CUSTOMER"],
                    token: "mock-jwt-token-customer"
                };
            }

            dispatch({ type: "LOGIN_USER", payload: mockUser });
            localStorage.setItem("auth", JSON.stringify(mockUser));
            reset();
            toast.success("Login Success");
            navigate("/");
            
            
        } catch (error) {
            console.log(error);
            toast.error("Invalid username or password");
            
        } finally {
            //setLoader(false); //tava dando problema de renderização setLoader(true)
            // então coloquei dentro da função que chamou aqui
        }
}

export const logOutUser = (navigate) => (dispatch) => {
    dispatch({ type:"LOG_OUT" });
    localStorage.removeItem("auth");
    navigate("/login");
};

export const registerNewUser 
    = (sendData, toast, reset, navigate, setLoader) => async (dispatch) => {
        try {
            // const { data } = await api.post("/auth/signup", sendData);
            console.log("Registration attempt with:", sendData);
            await new Promise(resolve => setTimeout(resolve, 1000)); 
            reset();
            toast.success("User Registered Successfully");
            navigate("/login");
        } catch (error) {
            console.log(error);
            toast.error("Registration failed - please try different credentials");
        } finally {
            setLoader(false);
        }
};



export const increaseCartQuantity = 
    (data, toast, currentQuantity, setCurrentQuantity) =>
    (dispatch, getState) => {
       
        const { products } = getState().products;
        const getProduct = products.find(
            (item) => item.productId === data.productId
        );

        const isQuantityExist = getProduct.quantity >= currentQuantity + 1;

        if (isQuantityExist) {
            const newQuantity = currentQuantity + 1;
            setCurrentQuantity(newQuantity);
            dispatch({
                type: "ADD_CART",
                payload: {...data, quantity: newQuantity  },
            });
            localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
        } else {
            toast.error("Quantity Reached to Limit");
        }

    };


export const decreaseCartQuantity = 
    (data, newQuantity) => (dispatch, getState) => {
        dispatch({
            type: "ADD_CART",
            payload: {...data, quantity: newQuantity},
        });
        localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
}    


export const removeFromCart =  (data, toast) => (dispatch, getState) => {
    dispatch({type: "REMOVE_CART", payload: data });
    toast.success(`${data.productName} removed from cart`);
    localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
}


// Função adaptada para o front
export const getUserAddresses = () => async (dispatch, getState) => {
    try {
        dispatch({ type: "IS_FETCHING" });
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simula delay
        
        const mockAddresses = [
            {
                id: 1,
                street: "Rua Humberto de luca, 245",
                city: "São Paulo",
                state: "SP",
                pincode: "01234-567",
                country: "Brasil",
                isDefault: true
            },
            {
                id: 2,
                street: "Av. João batista, 152",
                city: "São Paulo",
                state: "SP",
                pincode: "04567-890",
                country: "Brasil",
                isDefault: false
            }
        ];
        
        dispatch({type: "USER_ADDRESS", payload: mockAddresses});
        dispatch({ type: "IS_SUCCESS" });
    } catch (error) {
        dispatch({ 
            type: "IS_ERROR",
            payload: "Failed to fetch user addresses",
         });
    }
};

export const clearCheckoutAddress = () => {
    localStorage.removeItem("CHECKOUT_ADDRESS");
    return {
        type: "REMOVE_CHECKOUT_ADDRESS"
    };
};


export const deleteUserAddress = 
    (toast, addressId, setOpenDeleteModal) => async (dispatch, getState) => {
    try {
        dispatch({ type: "BUTTON_LOADER" });
        await new Promise(resolve => setTimeout(resolve, 1000)); 
    
        dispatch({ type: "IS_SUCCESS" });
        dispatch(getUserAddresses());
        dispatch(clearCheckoutAddress());
        toast.success("Address deleted successfully");
        toast.error("Função de deletar ainda n finalizada");
    } catch (error) {
        dispatch({ 
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Some Error Occured",
         });
    } finally {
        setOpenDeleteModal(false);
    }
};

export const selectUserCheckoutAddress = (address) => {
    localStorage.setItem("CHECKOUT_ADDRESS", JSON.stringify(address));
    
    return {
        type: "SELECT_CHECKOUT_ADDRESS",
        payload: address,
    }
};


export const addPaymentMethod = (method) => {
    return {
        type: "ADD_PAYMENT_METHOD",
        payload: method,
    }
};



export const createUserCart = (sendCartItems) => async (dispatch, getState) => {
    try {
        dispatch({ type: "IS_FETCHING" });
        dispatch({ 
            type: "GET_USER_CART_PRODUCTS", 
            payload: sendCartItems, 
            cartId: "cart-" + Date.now() 
        });
        await new Promise(resolve => setTimeout(resolve, 800)); // Simula delay
        dispatch({ type: "IS_SUCCESS" });

    } catch (error) {
        dispatch({ 
            type: "IS_ERROR",
            payload: error?.response?.data?.message || "Failed to create cart items",
         });
    }
};

export const getUserCart = () => async (dispatch, getState) => {
    try {
        dispatch({ type: "IS_FETCHING" });
        
        const state = getState();
        const { cart } = state.carts; 

        dispatch({ type: "USER_CART", payload: cart });
        dispatch({ type: "IS_SUCCESS" });
        
    } catch (error) {
        console.log(error);
        dispatch({ 
            type: "IS_ERROR",
            payload: "Failed to fetch cart",
        });
    }
};

export const clearCart = () => {
    localStorage.removeItem("cartItems");
    return {
        type: "CLEAR_CART"
    };
};