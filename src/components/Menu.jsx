import { useState } from 'react';

function Menu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      
      <button onClick={() => setIsOpen(true)}>Open Menu🍔</button>

      
      {isOpen && (
        <div className="menu-content">
          <h2>Peek a boo fn</h2>
          <p>This is the content of the menu that you couldnt see before.</p>
          
          <button onClick={() => setIsOpen(false)}>❌Close Menu</button>
        </div>
      )}
    </div>
  );
}

export default Menu;