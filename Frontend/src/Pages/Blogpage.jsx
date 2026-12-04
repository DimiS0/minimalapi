import {useState, useEffect} from "react"
import "../Pages/style3.css"
import BlogKaart from "../Componenten/blogkaart"
import NieuweBlog from "../Componenten/nieuweBlog"
import {haalBlogsOp, VerwijderBlog, WijzigBlog, maakBlogAan} from "../api/client.js"
import { useAuth } from "../me/Authcontext.jsx"


export default function BlogPage(){
    const[blogs,setBlogs] = useState([]);
    const[fout,setFout] = useState(false);
    const[open,setOpen] = useState(false);
    const isAdmin = useAuth();
    const gesorteerdeBlogs = [...blogs].sort((a,b) => new Date(b.datum) - new Date(a.datum));

    useEffect(() => {
        const controller = new AbortController();
        haalBlogsOp(controller.signal).then(setBlogs).catch((error) => { if (error.name !== "AbortError") setFout(true);
    });
    return () => controller.abort();
    },[]);

     async function verwijderen(id){
         setFout("");
        try{
            await VerwijderBlog(id);
            setBlogs((oudeBlogs) => oudeBlogs.filter((b) => b.id !== id));
        }
        catch(error){
            setFout("Verwijderen mislukt.")
        }
    }

            async function updateBlog(nieuweBlog){
            setFout("");

            try { 
            await WijzigBlog(nieuweBlog.id, nieuweBlog);
            setBlogs((oudeBlogs) => oudeBlogs.map((b) => (b.id === nieuweBlog.id ? nieuweBlog : b)))
            }

            catch(error) {
            setFout("Verwijderen mislukt.")
            }
        }

        async function maakBlog(nieuweBlog){
            setFout("");

            try {
           const nieuw = await maakBlogAan(nieuweBlog);
           setBlogs((huidigeblogs) => [...huidigeblogs, nieuw]);
                
            } catch (error) {
                setFout("blog aanmaken mislukt" + error.message);
            }
        }


    return(
        <>
            <main>
          <h1>My blog</h1>
          <p>Notes about my projects / lessons learned</p>
          {isAdmin && (<button onClick={() => setOpen(!open)}>Nieuwe Blog</button>)}

          {open && (<NieuweBlog maakBlog ={maakBlog} onClose = {() => setOpen(!open)} />)}

            <section className = "blog-grid">
        {fout && <p>Blogs konden niet worden geladen</p>}
        {gesorteerdeBlogs.map((blog) => (
            <BlogKaart key ={blog.id} blog = {blog} onVerwijderen = {verwijderen} onUpdate ={updateBlog} />
        ))}

        </section>
        </main>
        </>
    );

}