import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

export default function Explore() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [user, setUser] = useState(null);

  // Listen to Firebase auth state
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
    if (firebaseUser) {
      setUser({
        email: firebaseUser.email,
        name: firebaseUser.displayName || firebaseUser.email.split("@")[0],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${firebaseUser.displayName || firebaseUser.email.split("@")[0]}`,
      });
    } else {
      setUser(null);
    }
  });

  return () => unsubscribe();
}, []);


  const handlePost = (e) => {
    e.preventDefault();
    if (!newPost.trim() && !imageUrl.trim()) return;

    if (!user) {
      alert("Please log in to post a Twink.");
      return;
    }

    const post = {
      id: Date.now(),
      user: user.name,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`,
      content: newPost,
      image: imageUrl || null,
      createdAt: new Date().toLocaleString(),
    };

    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    setNewPost("");
    setImageUrl("");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-purple-100 via-pink-100 to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors">
        <div className="max-w-2xl mx-auto py-10 px-4">
          <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
            Explore Twinks ✨
          </h1>

          {/* Post Form */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-6 rounded-xl shadow-md mb-8">
            {user ? (
              <>
                <form onSubmit={handlePost} className="space-y-4">
                  <textarea
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder="What's on your mind? 🌟"
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none resize-none dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  ></textarea>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Image URL (optional)"
                    className="w-full px-4 py-2 rounded-lg border focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-lg shadow hover:scale-105 transition"
                  >
                    Post Twink
                  </button>
                </form>
              </>
            ) : (
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Please <a href="/login" className="text-blue-500">login</a> to post a Twink.
              </p>
            )}
          </div>

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center">
                No Twinks yet. Be the first to post! 🌟
              </p>
            ) : (
              posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-5 rounded-xl shadow-md"
                >
                  <div className="flex items-center space-x-4 mb-3">
                    <img
                      src={post.avatar}
                      alt="avatar"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white">
                        {post.user}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {post.createdAt}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    {post.content}
                  </p>
                  {post.image && (
                    <img
                      src={post.image}
                      alt="post"
                      className="rounded-lg max-h-80 w-full object-cover"
                    />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
