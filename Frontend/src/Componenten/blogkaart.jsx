import { useState } from 'react';
import { useAuth } from '../me/Authcontext';
import UpdateBlog from './updateBlog';

export default function BlogKaart({ blog , onVerwijderen , onUpdate}) {
    const {isAdmin} = useAuth();
    const [open, setOpen] = useState(false);
    return (
        <article className="article-card1">
            <div className="article-content1">
                <time dateTime={blog.datum}>{blog.datum}</time>
                <h2>{blog.title}</h2>
                <p>{blog.beschrijving}</p>
                <div className="divide-section"></div>

                <div className='adminpaneel'>
                { isAdmin &&(<><button onClick={() => setOpen(!open)}>bewerken</button><button onClick={() => onVerwijderen(blog.id)}>delete</button> </>)}
                {open && (<UpdateBlog key = {blog.id} blog = {blog} onUpdate = {onUpdate}  onClose={() => setOpen(false)} />)}
                <a href={blog.contentLink}>View blog/post</a>
                </div>

            </div>
        </article>
    );
}