import { Link } from "react-router-dom"
import AppImage from "./image"

const PostListItem = () => {
  return (
    <div className='flex flex-col xl:flex-row gap-8' >
        {/* imgage */}
        <div className="md:hidden xl:block xl:w-1/3">
            <AppImage src="postImg.jpeg" className="rounded-2xl object-cover" w="735"/>
        </div>
        
        {/* details */}
        <div className="flex flex-col gap-4 xl:w-2/3">
            <Link to="/test" className="text-4xl font-semibold">Lorem ipsum dolor sit amet consectetur ap, repellat perspiciatis repudiandae totam reprehenderit.</Link>

            <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span>Written by</span>
                <Link className="text-blue-800">Mansus</Link>
                <span>on</span>
                <Link className="text-blue-800">Web design</Link>
                <span>2 days ago</span>
            </div>

            <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore dolorum in nemo error rem accusamus voluptates enim natus sunt, neque possimus itaque explicabo laudantium, necessitatibus molestias tenetur fuga soluta quis!
            </p>
            <Link to="/test" className="underline text-blue-800 text-sm">Read More</Link>    
        </div>
        
    </div>
  )
}

export default PostListItem