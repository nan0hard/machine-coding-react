
const Settings = ({ data, setData }) => {
  
  const { theme } = data;

	const handleOnChange = (e) => {
		const { name, checked } = e.target;
    setData((prev) => ({...prev, theme: name}))
	};

  const handleSubmit = () => {
    console.log(JSON.stringify(data));
  }

	return (
		<div className="border border-green-300 flex flex-col gap-5 items-start py-10 px-5">
			<label>
        <input type="radio" name="light" checked={theme === 'light'} onChange={handleOnChange}/>
        Light
      </label>
			<label>
        <input type="radio" name="dark" checked={theme === 'dark'} onChange={handleOnChange}/>
        Dark
      </label>

      <button onClick={handleSubmit} className="border border-green-400 px-5 py-2 rounded-lg hover:cursor-pointer">Submit</button>
		</div>
	);
};

export default Settings;
