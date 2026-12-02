import {useState, useEffect} from "react"
import "../Pages/style3.css"
import BlogKaart from "../Componenten/blogkaart"
import {haalBlogsOp} from "../api/client.js"


export default function BlogPage(){
    const[blogs,setBlogs] = useState([]);
    const[fout,setFout] = useState(false);
    const gesorteerdeBlogs = [...blogs].sort((a,b) => new Date(b.datum) - new Date(a.datum));

    useEffect(() => {
        const controller = new AbortController();
        haalBlogsOp(controller.signal).then(setBlogs).catch((error) => { if (error.name !== "AbortError") setFout(true);
    });
    return () => controller.abort();
},[]);


    return(
        <>
            <section className = "blog-grid">
        {fout && <p>Blogs konden niet worden geladen</p>}
        {gesorteerdeBlogs.map((blog) => (
            <BlogKaart key ={blog.id} blog = {blog} />
        ))}

        </section>
        </>
    );

}