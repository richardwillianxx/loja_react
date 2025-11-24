import { useSelector } from "react-redux";
import ProductCard from "./shared/ProductCard";
import dev from "../assets/dev.jpg";

const About = () => {
    const {products} = useSelector((state) => state.products);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-slate-800 text-4xl font-bold text-center mb-12">
                Sobre Nós
            </h1>
           <div className="flex flex-col lg:flex-row justify-between items-center mb-12">
                <div className="w-full md:w-1/2 text-center md:text-left">
                <p className="text-lg mb-4">
                        HI! I'm Richard, a dev. Welcome to our e-commerce store! 
                        We are dedicated to providing the best products and services to our customers.
                        Our mission is to offer a seamless shopping experience while ensuring the highest 
                        quality of our products. This is one of the projects in my portfolio.
                </p>
                </div>

                <div className="w-full md:w-1/2 mb-6 md:mb-0 flex justify-center">
                    <div className="w-full max-w-md h-88 overflow-hidden rounded-lg shadow-lg">
                        <img
                            src={dev}
                            alt="About Us"
                            className="w-full h-full object-cover transform transition-all duration-500 hover:scale-110 hover:brightness-110 cursor-pointer"
                        />
                    </div>
                </div>
           </div>


           <div className="py-7 space-y-8">
            <h1 className="text-slate-800 text-4xl font-bold text-center">
                Nossos Produtos
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {products.slice(4, 7).map((product, index) => (
                <ProductCard 
                    key={index}
                    image={product.image}
                    productName={product.productName}
                    description={product.description}
                    specialPrice={product.specialPrice}
                    price={product.price}
                    about
                />
               ))
               }
            </div>
           </div>
        </div>
    );
}

export default About;