import "./index.css"

export default function FormView(){

    return(
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <form action="" className="border-2 w-sm px-6 py-4 rounded-md bg-linear-to-r from-blue-400 to-sky-400 shadow-md ring-1 ring-blue-400/50 shadow-stone-800">
            <h1 className="p-4 text-center -mx-6 -my-4   bg-red-500">Form Submit</h1>
            <input type="text" placeholder="Nama" className='border rounded-sm focus:border-red-700 focus:bg-emerald-50 outline-offset-1 focus:outline-offset-2 outline-blue-300 block pl-1.5 py-1.5 mt-7 mb-2 min-w-full' id="nama"/>
            <button className="block">s</button>
        </form>
        </div>
    )
}