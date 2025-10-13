const initialState = {
    products: [
      {
        productId: 652,
        productName: "Iphone Xs max",
        image: "https://placehold.co/600x400",
        description: "Experience the latest in mobile technology with advanced cameras, powerful processing, and an all-day battery.",
        quantity: 1,
        price: 1450.0,
        discount: 10.0,
        specialPrice: 1305.0,
      },
      {
        productId: 654,
        productName: "MacBook Air M2s",
        image: "https://placehold.co/600x400",
        description: "Ultra-thin laptop with Apple's M2 chip, providing fast performance in a lightweight, portable design.",
        quantity: 0,
        price: 2550.0,
        discount: 20.0,
        specialPrice: 2040.0,
      },
      {
        productId: 655,
        productName: "Samsung Galaxy S24 Ultra",
        image: "https://placehold.co/600x400",
        description: "Flagship Android phone with advanced AI features, superior camera system, and long-lasting battery.",
        quantity: 15,
        price: 1200.0,
        discount: 15.0,
        specialPrice: 1020.0,
      },
      {
        productId: 656,
        productName: "Sony WH-1000XM5 Headphones",
        image: "https://placehold.co/600x400",
        description: "Industry-leading noise canceling headphones with exceptional sound quality and 30-hour battery life.",
        quantity: 8,
        price: 399.0,
        discount: 10.0,
        specialPrice: 359.1,
      },
      {
        productId: 657,
        productName: "iPad Pro 12.9\"",
        image: "https://placehold.co/600x400",
        description: "Professional tablet with M2 chip, Liquid Retina XDR display, and compatibility with Apple Pencil.",
        quantity: 12,
        price: 1099.0,
        discount: 5.0,
        specialPrice: 1044.05,
      },
      {
        productId: 658,
        productName: "Dell XPS 13 Laptop",
        image: "https://placehold.co/600x400",
        description: "Compact laptop with InfinityEdge display, powerful Intel Core processors, and premium design.",
        quantity: 6,
        price: 999.0,
        discount: 12.0,
        specialPrice: 879.12,
      },
      {
        productId: 659,
        productName: "Apple Watch Series 9",
        image: "https://placehold.co/600x400",
        description: "Advanced smartwatch with health monitoring, GPS, and seamless integration with Apple ecosystem.",
        quantity: 20,
        price: 399.0,
        discount: 8.0,
        specialPrice: 367.08,
      },
      {
        productId: 660,
        productName: "Google Pixel 8 Pro",
        image: "https://placehold.co/600x400",
        description: "Premium Android phone with Google's Tensor G3 chip, advanced camera AI, and smooth Pixel experience.",
        quantity: 10,
        price: 899.0,
        discount: 12.0,
        specialPrice: 791.12,
      },
      {
        productId: 661,
        productName: "Samsung Galaxy Tab S9",
        image: "https://placehold.co/600x400",
        description: "High-performance Android tablet with Snapdragon 8 Gen 2 processor and S Pen included.",
        quantity: 7,
        price: 849.0,
        discount: 8.0,
        specialPrice: 781.08,
      },
      {
        productId: 662,
        productName: "Bose QuietComfort Ultra",
        image: "https://placehold.co/600x400",
        description: "Premium noise-canceling headphones with immersive audio and comfortable all-day wear.",
        quantity: 14,
        price: 429.0,
        discount: 15.0,
        specialPrice: 364.65,
      },
      {
        productId: 663,
        productName: "Microsoft Surface Laptop 5",
        image: "https://placehold.co/600x400",
        description: "Elegant Windows laptop with touchscreen, Intel Evo platform, and premium build quality.",
        quantity: 9,
        price: 1299.0,
        discount: 10.0,
        specialPrice: 1169.1,
      },
      {
        productId: 664,
        productName: "AirPods Pro 2nd Gen",
        image: "https://placehold.co/600x400",
        description: "Wireless earbuds with active noise cancellation, transparency mode, and spatial audio.",
        quantity: 25,
        price: 249.0,
        discount: 7.0,
        specialPrice: 231.57,
      },
      {
        productId: 665,
        productName: "PlayStation 5 Console",
        image: "https://placehold.co/600x400",
        description: "Next-gen gaming console with 4K gaming, ultra-fast SSD, and immersive haptic feedback.",
        quantity: 5,
        price: 499.0,
        discount: 0.0,
        specialPrice: 499.0,
      },
      {
        productId: 666,
        productName: "Nintendo Switch OLED",
        image: "https://placehold.co/600x400",
        description: "Hybrid gaming console with vibrant OLED screen, versatile play modes, and extensive game library.",
        quantity: 11,
        price: 349.0,
        discount: 5.0,
        specialPrice: 331.55,
      }
    ],
    categories: 
    [  
      { categoryId: 1, categoryName: "Tecnologia" },
      { categoryId: 2, categoryName: "Esportes" },
      { categoryId: 3, categoryName: "Música" },
      { categoryId: 4, categoryName: "Ciência" },
      { categoryId: 5, categoryName: "Viagens" },
    ],
    pagination: {},
  };


export const productReducer = (state = initialState, action) => {
    switch (action.type) {
        case "FETCH_PRODUCTS":
            return {
                ...state,
                products: action.payload,
                pagination: {
                    ...state.pagination,
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalElements: action.totalElements,
                    totalPages: action.totalPages,
                    lastPage: action.lastPage,
                },
            };
    
        case "FETCH_CATEGORIES":
            return {
                ...state,
                categories: action.payload,
                pagination: {
                    ...state.pagination,
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalElements: action.totalElements,
                    totalPages: action.totalPages,
                    lastPage: action.lastPage,
                },
            };
        
        default:
            return state;
    }
};