import { useState } from 'react';
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-none">
    <button className="btn btn-square btn-ghost" onClick={() => setIsOpen(!isOpen)}>
    {isOpen ? 'Close Menu' : 'Open Menu'}
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="bg-sky-600 inline-block h-5 w-5 stroke-current"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
    </button>
  </div>
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">Nile APP</a>
  </div>
  <div className="flex-none">
    <button className="btn btn-square btn-ghost">
    </button>
    {isOpen && (
      <ul>
      <li> <a href="#">Home</a></li>
      <li> <a href="#">About</a></li>
      <li> <a href="#">Portfolio</a></li>
      <li> <a href="#">Contact</a></li>
      </ul>
      )}
  </div>
</div>
  );
}

export default Header;