
const Profile = ( { data, setData } : {data: {name : string, age: number, email: string}, setData: Function}) => {

	const handleOnChange = (e) => {
		const { name, value } = e.target;
		setData((prev) => ({ ...prev, [name]: value }));
	};

	return (
		<div className="border border-green-300 flex flex-col gap-5 items-start py-10 px-5">
			<div className="grid grid-cols-2">
				<label>Name: </label>
				<input
					type="text"
					className="border-green-300 border focus:border-green-300 p-2"
					value={data.name}
					onChange={handleOnChange}
          name="name"
				/>
			</div>
			<div className="grid grid-cols-2">
				<label>Age: </label>
				<input
					type="number"
					className="border-green-300 border focus:border-green-300 p-2"
          name="age"
          value={data.age}
          onChange={handleOnChange}
				/>
			</div>
			<div className="grid grid-cols-2">
				<label>Email: </label>
				<input
					type="text"
					className="border-green-300 border focus:border-green-300 p-2"
          name="email"
          value={data.email}
          onChange={handleOnChange}
				/>
			</div>
		</div>
	);
};

export default Profile;
