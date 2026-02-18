import Link from "next/link";
import { PlusCircleIcon, TrashIcon } from "@heroicons/react/24/solid";
export default function Home() {
    return (
        <div className="mt-10">
            <h1>Home Page,</h1>
            {/* SEARCH BAR */}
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
                            className="block min-w-0 grow py-1 pr-3 pl-1 font-medium text-md text-gray-900 placeholder:text-gray-500 focus:outline-none"
                        />
                    </div>
                </div>
                {/* New Estimate Button */}
                <div className="col-span-1">
                    <Link href="/new-estimate">
                        <button className="flex space-x-6 items-center bg-green-600 text-white px-3 py-2 font-semibold text-sm rounded-sm cursor-pointer ">
                            <PlusCircleIcon className="w-5 h-5" />
                            &nbsp; New Order
                        </button>
                    </Link>
                </div>
            </div>
            {/* TABLES */}
            <div className="mt-4 text-center">
                <div className="grid grid-cols-5 pl-4 pr-0 p-3 font-extrabold bg-gray-200">
                    <h1 className="text-left">Party Name</h1>
                    <h1>Amount</h1>
                    <h1>Date</h1>
                    <h1>Est. No</h1>
                    <h1>Actions</h1>
                </div>
                <div className="cursor-pointer grid grid-cols-5 pl-4 pr-0 p-3 border-t border-gray-200 bg-gray-50 hover:bg-gray-100 font-semibold text-gray-500">
                    <p className="text-left">Ezzy Power Tools</p>
                    <p>15266</p>
                    <p>05 Feb </p>
                    <p>19</p>
                    <p>
                        <TrashIcon className="w-5 h-6 text-red-400 mx-auto " />
                    </p>
                </div>
                <div className="cursor-pointer grid grid-cols-5 pl-4 pr-0 p-3 border-t border-gray-200 hover:bg-gray-100 font-semibold text-gray-500">
                    <p className="text-left">Shekhar - Bahjoi</p>
                    <p>29225</p>
                    <p>08 Feb </p>
                    <p>23</p>
                    <p>
                        <TrashIcon className="w-5 h-6 text-red-400 mx-auto " />
                    </p>
                </div>
                <div className=" cursor-pointer grid grid-cols-5 pl-4 pr-0 p-3 border-t border-gray-200 bg-gray-50 hover:bg-gray-100 font-semibold text-gray-500">
                    <p className="text-left">Arshan Tools</p>
                    <p>52385</p>
                    <p>08 Feb</p>
                    <p>21</p>
                    <p>
                        <TrashIcon className="w-5 h-6 text-red-400 mx-auto " />
                    </p>
                </div>
            </div>
        </div>
    );
}
