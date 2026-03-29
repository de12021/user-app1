function Search({ text, setText }) {
  return (
    <input
      className="search"
      placeholder="Search..."
      value={text}
      onChange={e => setText(e.target.value)}
    />
  )
}

export default Search