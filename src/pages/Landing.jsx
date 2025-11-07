import { Link } from "react-router-dom"; 
import Layout from "../components/Layout";

export default function Landing() {
  return (
    <Layout>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
        
        {/* Background Image */}
        <img 
          src="https://media.istockphoto.com/id/1178330738/photo/background.webp?a=1&b=1&s=612x612&w=0&k=20&c=t2jHmL9MS2vmFXSxzpfz3YELtIC9unmBOUxu0c3pXZ4=" 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 dark:opacity-20"
        />

        {/* Hero Section */}
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white drop-shadow-lg">
            Welcome to <span className="text-purple-600 dark:text-purple-400">TwinkTo 🚀</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
            A platform where <span className="font-semibold">professional growth</span> meets 
            <span className="font-semibold"> personal expression</span>.  
            Build your career like <span className="text-blue-600 font-medium">LinkedIn</span>,  
            share moments like <span className="text-pink-600 font-medium">Instagram</span>,  
            and voice your ideas with quick <span className="text-purple-600 font-medium">Twinks</span>.
          </p>

          {/* Buttons - consistent style */}
          <div className="mt-8 flex gap-4 justify-center flex-wrap">
            {[
              { label: "Login", path: "/login" },
              { label: "Home", path: "/home" },
              { label: "Explore", path: "/explore" },
              { label: "Profile", path: "/profile" },
               { label: "Professional", path: "/professional" },
            ].map((btn, idx) => (
              <Link to={btn.path} key={idx}>
                <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-400 to-blue-400 text-white font-semibold shadow hover:scale-105 transition">
                  {btn.label}
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
