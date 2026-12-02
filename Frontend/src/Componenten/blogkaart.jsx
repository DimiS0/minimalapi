export default function BlogKaart({ blog }) {
    return (
        <article className="article-card1">
            <div className="article-content1">
                <time dateTime={blog.datum}>{blog.datum}</time>
                <h2>{blog.title}</h2>
                <p>{blog.beschrijving}</p>
                <div className="divide-section"></div>
                <a href={blog.contentLink}>View blog/post</a>
            </div>
        </article>
    );
}