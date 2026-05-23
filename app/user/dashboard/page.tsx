export default function Dashboard() {
    return (
        <main className="flex">
            <aside className="h-screen w-[270px] p-8 bg-surface flex flex-col ">
                <h1 className="text-primary text-2xl font-semibold text-center">DW</h1>
                <div className=" mt-4 ">
                    <p className="pl-4">Menu</p>

                    <ul className="flex flex-col gap-3">
                        <li className="px-4 py-2 text-xl cursor-pointer text-gray-500 hover:text-primary transition duration-300 ease-in-out">ponem</li>
                        <li className="px-4 py-2 text-xl cursor-pointer text-gray-500 font-extrathin hover:text-primary transition duration-300 ease-in-out">ponem</li>
                        <li className="px-4 py-2 text-xl cursor-pointer text-gray-500  hover:text-primary transition duration-300 ease-in-out">ponem</li>
                        <li className="px-4 py-2 text-xl cursor-pointer text-gray-500 hover:text-primary transition duration-300 ease-in-out">ponem</li>
                    </ul>
                </div>
                <div className=" mt-16 ">
                    <p className="pl-4">General</p>

                    <ul className="flex flex-col gap-3">
                        <li className="px-4 py-2 text-xl cursor-pointer text-gray-500 hover:text-primary transition duration-300 ease-in-out">ponem</li>
                        <li className="px-4 py-2 text-xl cursor-pointer text-gray-500 font-extrathin hover:text-primary transition duration-300 ease-in-out">Logout</li>
                    </ul>
                </div>
            </aside>

            <section className="p-10">
                ddd
            </section>
        </main>
    )
}