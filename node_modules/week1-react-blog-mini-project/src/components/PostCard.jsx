export default function PostCard({post}){return <article><span>{post.category}</span><h2>{post.title}</h2><p>{post.excerpt}</p><small>{post.date}</small></article>}
