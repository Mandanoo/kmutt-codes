function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem', background: '#2f2923', color: '#fff' }}>
      <div className="logo" style={{fontSize: '2rem'}}>FurreverHome</div>
      <ul style={{ fontSize: 20, display: 'flex', listStyle: 'none', gap: '3rem', margin: 0, paddingTop: 4 }}>
        <li><a href="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</a></li>
        <li><a href="/about" style={{ color: '#fff', textDecoration: 'none' }}>About</a></li>
        <li><a href="/adopt-pets" style={{ color: '#fff', textDecoration: 'none' }}>Adopt Pets</a></li>
        <li><a href="/contact" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a></li>
        <li><button style={{fontSize: 20, padding: 2}}>Adopt Now</button></li>
      </ul>
    </nav>
  );
}

export default Navbar;