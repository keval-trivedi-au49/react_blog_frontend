import { useEffect, useState } from "react";
import { addBlog, getAllBlogs } from "../services/user_service/blog.service";
import "./BlogCard.css"
import { ButtonComp } from "./buttons/ButtonComp";
import { DynamicForm } from "./forms/DynamicForm";

export const Dashboard = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const fetchBlogs = async () => {
        try {
            const allBlogs = await getAllBlogs();
            // console.log(allBlogs.data)
            setBlogs(allBlogs.data.data);
        } catch (err) {
            console.error("Failed to fetch blogs:", err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchBlogs();
    }, []);

    const [showForm, setShowForm] = useState(false);
    const formFields = [
        { name: "title", label: "Title" },
        { name: "slug", label: "Slug" },
        { name: "url", label: "URL" },
    ]

    const handleAddBlog = async (data) => {
        await addBlog(data)
        await fetchBlogs();
        setShowForm(false)
    }

    if (loading) {
        return (
            <section className="dashboard-page">
                <div className="dashboard-hero">
                    <div>
                        <span className="eyebrow">Loading</span>
                        <h1>Preparing your content feed...</h1>
                    </div>
                </div>
                <div className="loading-panel">Loading Content...</div>
            </section>
        )
    }

    return (
        <section className="dashboard-page">
            <div className="dashboard-hero">
                <div>
                    <span className="eyebrow">Dashboard</span>
                    <h1>Curate, preview, and manage every visual story in one place.</h1>
                    <p>
                        A cleaner feed, smoother interactions, and a flexible layout that adapts from phones to large screens.
                    </p>
                </div>
                <div className="dashboard-hero__actions">
                    <ButtonComp name="Add Blog" onClick={() => setShowForm(true)}></ButtonComp>
                </div>
            </div>

            {showForm && (
                <DynamicForm
                    title="Add Blog"
                    fields={formFields}
                    onSubmit={handleAddBlog}
                    onClose={() => setShowForm(false)}
                />
            )}

            <div className="dashboard-summary">
                <div className="summary-card">
                    <span>Total Posts</span>
                    <strong>{blogs.length}</strong>
                </div>
                <div className="summary-card">
                    <span>Display Mode</span>
                    <strong>Responsive Feed</strong>
                </div>
                <div className="summary-card">
                    <span>Experience</span>
                    <strong>Animated UI</strong>
                </div>
            </div>

            <div className="feed-container">
                {!blogs.length ? (
                    <div className="empty-state">
                        <h3>No Blogs Found</h3>
                        <p>Add your first blog to start building a richer visual feed.</p>
                    </div>
                ) : (
                    blogs.map((blog, index) => (
                        <article className="feed-card" key={blog.id} style={{ animationDelay: `${index * 90}ms` }}>
                            <div className="feed-card__meta">
                                <span className="feed-tag">Featured Story</span>
                                <span className="feed-index">{String(index + 1).padStart(2, "0")}</span>
                            </div>
                            <h3>{blog.title}</h3>
                            <div className="feed-img-wrap">
                                <img src={blog.url} alt={blog.title} className="feed-img" />
                            </div>
                        </article>
                    ))
                )}
            </div>
        </section>
    );
}
