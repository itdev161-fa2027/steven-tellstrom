import {useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);
// add search state
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // wait for typing to pause before updating the serach so it doesn't fetch on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts(debouncedSearchTerm);
        setPosts(data);
        setError(null);
      } catch (err) {
        setError(
          'Failed to load posts. Make sure the backend server is running.',
        );
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [debouncedSearchTerm]);

  const handleClear = () => {
    setSearchTerm('');
  };

  if (error) {
    return <div className="container error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          {searchTerm && (
            <button
              type="button"
              className="clear-search-button"
              onClick={handleClear}
            >
              clear
            </button>
          )}

        </div>
        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
          ) : (
            <p className="auth-message">
              <Link to="/login">Login</Link> or <Link to="/register">register</Link> to create posts.
            </p>
          )}
      </div>
      {loading ? (
        <div className="loading">Loading posts...</div>
      ) : posts.length === 0 ? (
        debouncedSearchTerm ? (
          <div className="no-posts">
            <p>No matches found for "{debouncedSearchTerm}".</p>
          </div>
        ) : (
          <div className="no-posts">
            <p>No posts yet. Check back later!</p>
          </div>
        )
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
