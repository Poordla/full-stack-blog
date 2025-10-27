import { Link } from "react-router-dom";
import AppImage from "../components/image.jsx";
import PostMenuActions from "../components/PostMenuActions.jsx";
import Search from "../components/Search.jsx";
import Comments from "../components/Comments.jsx";

const SinglePostPage = () => {
  return (
    <div className='flex flex-col gap-8' >
      {/* details */}
      <div className="flex gap-8">
        <div className="lg:w-3/5 flex flex-col gap-8">
          <h1 className="text-xl md:text-3xl xl:text-4xl 2xl:text-5xl font-semibold">Lorem ipsum dolimus quisquam est laborum.</h1>


          <div className="flex Items-center gap-2 text-gray-400 text-sm">
            <span>Written by</span>
            <Link className="text-blue-800">Mansus</Link>
            <span>on</span>
            <Link className="text-blue-800">2 days ago</Link>
          </div>
          <p className="text-gray-500 font-medium">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius harum recusandae necessitatibus porro officia ipsum, impedit beatae minima et aliquid dicta. Modi praesentium neque, non culpa aspernatur quaerat alias eaque.
          </p>
        </div>
        <div className="hidden lg:block w-2/5">
          <AppImage src="postImg.jpeg" w="450" className="rounded-2xl" />
        </div>
      </div>
      {/* content */}
      <div className="flex flex-col md:flex-row gap-12">
        {/* test */}
        <div className="lg:text-lg flex flex-col gap-6 text-justify">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.

          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.

          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.

          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.

          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum deserunt deleniti aperiam suscipit itaque, magnam perspiciatis repellendus quas beatae aspernatur alias veritatis? Repellendus eum veniam asperiores. Qui totam mollitia suscipit.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga similique possimus excepturi magni veniam eveniet, nostrum, at dolore nam perspiciatis ratione praesentium obcaecati? Non voluptates mollitia amet autem necessitatibus fuga.
          </p>
        </div>
        {/* meum */}
        <div className="px-4 h-max sticky top-8">
          <h1 className="mb-4 text-sm font-medium">Author</h1>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-8">
              <AppImage src="./userImg.jpeg" className="w-12 h-12 rounded-full object-cover" w="48" h="48" />
              <Link className="text-blue-800">Mansus</Link>
            </div>
            <p className="text-sm text-gray-500">Lorem ipsum dolor sit ametcomm deleniti, maiores ipsum.</p>
            <div className="flex gap-2">
              <Link>
                <AppImage src="facebook.svg" />
              </Link>
              <Link>
                <AppImage src="instagram.svg" />
              </Link>
            </div>
          </div>

          <PostMenuActions />
          <h1 className="mt-8 mb-4 text-sm font-medium">Categories</h1>
          <div className="flex flex-col gap-2 text-sm">
            <Link className="underline">All</Link>
            <Link className="underline" to="/">
              Web Design
            </Link>
            <Link className="underline" to="/">
              Development
            </Link>
            <Link className="underline" to="/">
              Databases
            </Link>
            <Link className="underline" to="/">
              Search Engines
            </Link>
            <Link className="underline" to="/">
              Marketing
            </Link>
          </div>
          <h1 className="mt-8 mb-4 text-sm font-medium">Search</h1>
          <Search />
        </div>
      </div>
      <Comments />
    </div>
  )
}

export default SinglePostPage