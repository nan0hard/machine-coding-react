const Interests = ({ data, setData }) => {
	const { interests } = data;

  const handleOnChange = (e) => {
    const {name, checked} = e.target;
    setData((prev) => ({
      ...prev,
      interests: checked ? [...prev.interests, name] : prev.interests.filter((item: string) => item !== name)
    }))
  } 

	return (
		<div className="border border-green-300 flex flex-col gap-5 items-start py-10 px-5">
      <label>
        <input type="checkbox" name="Coding" onChange={handleOnChange} checked={interests.includes("Coding")} />
        Web Development
      </label>
      <label>
        <input type="checkbox" name="Cold Email" onChange={handleOnChange}checked={interests.includes("Cold Email")} />
        Cold Email
      </label>
      <label>
        <input type="checkbox" name="Maths" onChange={handleOnChange} checked={interests.includes("Maths")} />
        Maths
      </label>
      <label>
        <input type="checkbox" name="Science" onChange={handleOnChange} checked={interests.includes("Science")}/>
        Science
      </label>
      <label>
        <input type="checkbox" name="Food" onChange={handleOnChange} checked={interests.includes("Food")}/>
        Food
      </label>
    </div>
	);
};

export default Interests;
