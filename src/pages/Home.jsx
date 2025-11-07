import { Link } from "react-router-dom";
import Layout from "../components/Layout";

export default function Home() {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-100 to-blue-100 
                      dark:from-gray-900 dark:via-gray-950 dark:to-black transition-colors duration-500">

        {/* Hero Section */}
        <section
          className="relative text-center py-28 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>
          <div className="relative z-10 px-6">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              Welcome to TwinkTo: Share Your Sparkling Moments
            </h1>
            <p className="text-gray-200 max-w-2xl mx-auto mb-6">
              Connect with friends, discover new interests, and express yourself
              in a beautiful, vibrant community. Your journey begins here.
            </p>

            {/* Navigate to Explore */}
            <Link
              to="/explore"
              className="inline-block px-6 py-3 bg-gradient-to-r from-pink-400 to-blue-400 dark:from-purple-500 dark:to-pink-500 
                         text-white font-semibold rounded-xl shadow hover:scale-105 transition-transform"
            >
              Explore Moments
            </Link>
          </div>
        </section>

        {/* Explore Section */}
        <section className="px-6 py-20 max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-pink-200 mb-12 text-center">
            Explore Our Latest Moments
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

            {/* Card 1 */}
            <div className="bg-white/80 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl shadow-lg 
                            overflow-hidden hover:shadow-2xl transition">
              <img src="https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=400&h=250&fit=crop" alt="Writing" className="w-full h-40 object-cover"/>
              <div className="p-6">
                <span className="text-xs bg-green-100 dark:bg-green-900 dark:text-green-300 text-green-600 px-2 py-1 rounded">
                  Community
                </span>
                <h3 className="text-lg font-semibold mt-3 text-gray-800 dark:text-gray-100">
                  Unleash Your Inner Storyteller
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Discover tips to make your posts more engaging and meaningful.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white/80 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl shadow-lg 
                            overflow-hidden hover:shadow-2xl transition">
              <img src="https://images.unsplash.com/photo-1615983234885-918e049a2254?w=600&auto=format&fit=crop&q=60" alt="Conference" className="w-full h-40 object-cover"/>
              <div className="p-6">
                <span className="text-xs bg-blue-100 dark:bg-blue-900 dark:text-blue-300 text-blue-600 px-2 py-1 rounded">
                  Socialism
                </span>
                <h3 className="text-lg font-semibold mt-3 text-gray-800 dark:text-gray-100">
                  Spread Connections!
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Socialize virtually and connect both formally and informally.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white/80 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
              <img 
                src="https://media.istockphoto.com/id/1291534572/photo/closeup-of-tomato-plant-blossoms-beautiful-yellow-flowers-of-tomato-plant-growing-tomato-plant.webp?a=1&b=1&s=612x612&w=0&k=20&c=kHXkrR1DLyArcIoTjfyhKAKuqn7Pl7zuf4feYwJwk40=" 
                alt="Inspiration" 
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <span className="text-xs bg-pink-100 dark:bg-pink-900 dark:text-pink-300 text-pink-600 px-2 py-1 rounded">
                  Inspiration
                </span>
                <h3 className="text-lg font-semibold mt-3 text-gray-800 dark:text-gray-100">
                  Finding Beauty in Small Things
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Sometimes it’s the little things that bring the most joy.
                </p>
              </div>
            </div>
          </div>

          {/* Navigate to Explore */}
          <div className="text-center mt-12">
            <Link
              to="/explore"
              className="inline-block px-6 py-3 bg-gradient-to-r from-purple-400 to-blue-400 dark:from-purple-600 dark:to-pink-500 
                         text-white font-semibold rounded-xl shadow hover:scale-105 transition-transform"
            >
              View More Posts
            </Link>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="text-center py-16 bg-white/80 dark:bg-gray-800/70 backdrop-blur-lg 
                            rounded-xl shadow-lg max-w-3xl mx-auto mb-16 transition-colors duration-500">
          <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-pink-200">
            Join Our Newsletter
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Stay updated with the latest posts, tips, and community highlights!
          </p>
          <div className="flex justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-xl border border-gray-300 dark:border-gray-600 
                         bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 focus:outline-none"
            />
            <button className="px-6 py-2 bg-blue-500 dark:bg-pink-600 text-white rounded-r-xl 
                               hover:bg-blue-600 dark:hover:bg-pink-700">
              Subscribe
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
}
