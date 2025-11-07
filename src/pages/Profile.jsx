import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editBio, setEditBio] = useState("");

  // Listen to Firebase auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // User is logged in
        setUser({
          email: firebaseUser.email,
          name: firebaseUser.displayName || firebaseUser.email.split("@")[0],
          bio: "✨ Dreamer. Creator. Sharing life’s sparkling moments.",
        });
        setEditName(firebaseUser.displayName || firebaseUser.email.split("@")[0]);
        setEditBio("✨ Dreamer. Creator. Sharing life’s sparkling moments.");
      } else {
        // User not logged in
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSave = () => {
    if (!user) return;
    const updatedUser = { ...user, name: editName, bio: editBio };
    setUser(updatedUser);
    // Optionally, you could save extra user data in Firestore here
    setIsEditing(false);
  };

  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center text-gray-600 dark:text-gray-300">
          Please log in to view your profile.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors">
        <div className="max-w-4xl mx-auto py-12">
          {/* Cover */}
          <div className="h-40 bg-gradient-to-r from-pink-300 to-blue-300 dark:from-purple-700 dark:to-blue-800 rounded-xl"></div>

          {/* Avatar + Info */}
          <div className="relative -mt-16 flex items-center space-x-6 px-6">
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
              alt="avatar"
              className="w-28 h-28 rounded-full border-4 border-white shadow-lg bg-gray-100 dark:border-gray-800"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                {user.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">@{user.name?.toLowerCase()}</p>
              <button
                onClick={() => setIsEditing(true)}
                className="mt-3 px-4 py-2 bg-gradient-to-r from-purple-400 to-blue-400 text-white rounded-lg shadow hover:scale-105 transition"
              >
                Edit Profile
              </button>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-6 px-6">
            <p className="text-gray-700 dark:text-gray-300">{user.bio}</p>
          </div>

          {/* Posts */}
          <div className="mt-10 grid md:grid-cols-2 gap-6 px-6">
            <div className="bg-white/70 dark:bg-gray-800 backdrop-blur-md p-4 rounded-xl shadow">
              <p className="text-gray-700 dark:text-gray-300">Had a wonderful day exploring nature! 🌿</p>
            </div>
            <div className="bg-white/70 dark:bg-gray-800 backdrop-blur-md p-4 rounded-xl shadow">
              <p className="text-gray-700 dark:text-gray-300">Excited to share my new project today 🚀</p>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg w-96">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Edit Profile
            </h3>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Enter your name"
              className="w-full mb-3 px-4 py-2 rounded-lg border focus:outline-none dark:bg-gray-800 dark:text-white"
            />
            <textarea
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              placeholder="Enter your bio"
              className="w-full mb-3 px-4 py-2 rounded-lg border focus:outline-none dark:bg-gray-800 dark:text-white"
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-lg border text-gray-600 dark:text-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-gradient-to-r from-purple-400 to-blue-400 text-white rounded-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
