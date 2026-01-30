export const metadata = {
    title: "Post Page",
    description: "This is the post page for the ABC Next Website",
}

const PostPage = async () => {

    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    return (
        <div>
            <h1 className='text-2xl text-red-400 text-center mt-5'>This is the post page</h1>
            <div className='xl:grid grid-cols-3 gap-4 justify-items-center mt-10'>
                {
                    data.slice(0, 3).map(post => (
                        <div key={post.id} className="card bg-base-100 w-80 shadow-sm">
                            <figure>
                                <img
                                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">Card Title</h2>
                                <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                <div className="card-actions justify-end">
                                    <button className="btn btn-primary">Buy Now</button>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default PostPage;