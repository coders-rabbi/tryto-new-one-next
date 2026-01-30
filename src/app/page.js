import Image from "next/image";

const MainPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mt-10">
        This is Home page!
      </h1>

      <Image
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500"
        width={500}
        height={500}
        alt="Home page image"
        className="mx-auto"
      />
      <h1 className="text-3xl mt-5 text-red-800 text-center font-semibold">Perfectly using the image tag</h1>
    </div>
  );
};

export default MainPage;
