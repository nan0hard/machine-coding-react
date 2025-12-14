import { useState } from "react";
import Profile from "./Profile";
import Interests from "./Interests";
import Settings from "./Settings";

const tabs = [
	{ name: "Profile", Component: Profile },
	{ name: "Interests", Component: Interests },
	{ name: "Settings", Component: Settings },
];

const TabForm = () => {
	const [activeTab, setActiveTab] = useState(0);
	const [data, setData] = useState({
		name: "",
		age: "",
		email: "",
		interests: [],
		theme: 'dark'
	});

	const handleClick = (index: number) => {
		setActiveTab(index);
	};

	const ActiveTab = tabs[activeTab].Component;

	return (
		<>
			<h1>TabForm</h1>
			<div className="flex">
				{tabs.map(({ name }, index) => (
					<div
						key={name}
						onClick={() => handleClick(index)}
						className={`border-2 px-4 py-2 rounded-lg hover:cursor-pointer w-28
							${activeTab === index ? "bg-amber-700 border-amber-100" : ""}`}
					>
						{name}
					</div>
				))}
			</div>
			<div>
				<ActiveTab data={data} setData={setData} />
			</div>
		</>
	);
};

export default TabForm;
