import { useState } from "react";
import Layout from "../components/Layout";

export default function Professional() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");

  const handleSendMessage = () => {
    alert(`Message sent to ${selectedUser.name}: ${message}`);
    setMessage("");
    setSelectedUser(null); // close modal after sending
  };

  const users = [
    {
      name: "Sophia Hopper",
      role: "UI/UX Designer",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Arjun Patel",
      role: "Full Stack Developer",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Neha Kapoor",
      role: "Marketing Specialist",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50 
                      dark:from-gray-900 dark:via-gray-950 dark:to-black transition-colors duration-500 p-8">

        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-pink-200">
            Build Your Professional Network
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-3">
            Connect, collaborate, and grow with like-minded professionals.
          </p>
        </div>

        {/* Connections Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {users.map((user, idx) => (
            <div
              key={idx}
              className="bg-white/80 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl shadow-lg p-6 flex flex-col items-center hover:shadow-2xl transition"
            >
              <img
                src={user.img}
                alt="User"
                className="w-20 h-20 rounded-full shadow-md object-cover"
              />
              <h3 className="mt-4 text-lg font-semibold text-gray-800 dark:text-gray-100">
                {user.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {user.role}
              </p>
              <button
                onClick={() => setSelectedUser(user)}
                className="mt-4 px-4 py-2 bg-blue-500 dark:bg-pink-600 text-white rounded-lg hover:scale-105 transition"
              >
                Connect
              </button>
            </div>
          ))}
        </div>

        {/* Message Modal */}
        {selectedUser && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md">
              <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                Message {selectedUser.name}
              </h2>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Write your message to ${selectedUser.name}...`}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 
                           bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 mb-4"
                rows={4}
              ></textarea>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:scale-105 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 rounded-lg bg-blue-500 dark:bg-pink-600 text-white hover:scale-105 transition"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Professional Posts Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-pink-200 mb-6">
            Professional Posts
          </h2>
          <div className="bg-white/80 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl shadow-lg p-6 mb-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">
              Sophia Hopper
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Just finished working on a new design project — excited to share my journey of building intuitive user experiences!
            </p>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/70 backdrop-blur-lg rounded-xl shadow-lg p-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">
              Arjun Patel
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Exploring the latest in MERN stack development. Let’s collaborate on some open-source projects!
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
