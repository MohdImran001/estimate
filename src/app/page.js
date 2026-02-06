import { PlusCircleIcon } from "@heroicons/react/24/solid";
export default function Home() {
    return (
        <div className="mt-10">
            <h1>Home Page,</h1>
            <div className="grid grid-cols-4 gap-2 items-center">
                {/* Search Bar */}
                <div className="col-span-2">
                    <div className="flex items-center bg-gray-200 px-4 py-1 focus-within:bg-gray-200 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2  rounded-sm">
                        <div className="shrink-0 text-md text-gray-500 select-none font-medium">
                            Estimates /
                        </div>
                        <input
                            id="username"
                            type="text"
                            name="username"
                            placeholder="gv electricals ..."
                            className="block min-w-0 grow py-1 pr-3 pl-1 font-medium  text-md text-gray-900 placeholder:text-gray-500 focus:outline-none"
                        />
                    </div>
                </div>
                {/* New Estimate Button */}
                <div className="col-span-1">
                    <button className="flex space-x-6 items-center bg-green-600 text-white px-3 py-2 font-semibold text-sm rounded-sm cursor-pointer ">
                        <PlusCircleIcon className="w-5 h-5" />
                        &nbsp; New Order
                    </button>
                </div>
            </div>
        </div>
    );
}
