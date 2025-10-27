import AppImage from "./image"

const Comment = () => {
  return (
    <div className='p-4 bg-slate-50 rounded-xl mb-8' >
        <div className="flex items-center gap-4">
          <AppImage src="userImg.jpeg" className="w-10 h-10 rounded-full object-cover" w="40" />
          <span className="font-medium text-blue-800">Mansus</span>
          <span className="text-sm text-gray-500">2 DAYS AGO</span>
        </div>
        <div className="mt-4">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam eum cum nemo, voluptate reprehenderit vel nam tempore amet explicabo! Est ex quas aliquid fugit beatae magni repellendus fugiat quo ea.</p>
        </div>
    </div>
  )
}

export default Comment