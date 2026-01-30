
// This is for the SEO of the About page
export const metadata = {
    title: "About Page",
    description: "This is the about page for the ABC Next Website",
}
const aboutPage = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-center mt-10">This is about page</h1>
            <h1 className="text-2xl font-semibold text-center mt-5">Hello Rabbi How is it going?</h1>
            <p className="">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perferendis, voluptas!</p>
        </div>
    );
};

export default aboutPage;