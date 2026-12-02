import { AppType } from '../types';

interface StartMenuProps {
  onClose: () => void;
  onOpenWindow: (appType: AppType) => void;
}

export default function StartMenu({ onClose, onOpenWindow }: StartMenuProps) {
  const menuItems = [
    { name: 'Haunted Clippy 👻', appType: 'clippy' as AppType },
    { name: 'Possessed Notepad 📝', appType: 'notepad' as AppType },
    { name: 'NecroPaint 🎨', appType: 'paint' as AppType },
    { name: 'Ghost Terminal 💀', appType: 'terminal' as AppType },
  ];

  const handleItemClick = (appType: AppType) => {
    onOpenWindow(appType);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      
      {/* Menu */}
      <div className="absolute bottom-10 left-1 w-64 bg-win95-gray win95-border z-50">
        <div className="flex">
          {/* Sidebar */}
          <div className="w-8 bg-win95-dark-gray flex items-end pb-2">
            <div 
              className="text-white font-bold text-xs transform -rotate-90 origin-bottom-left whitespace-nowrap ml-6"
              style={{ textShadow: '1px 1px 2px black' }}
            >
              Necro95 OS
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleItemClick(item.appType)}
                className="w-full text-left px-4 py-2 hover:bg-win95-title hover:text-white text-sm"
              >
                {item.name}
              </button>
            ))}
            <div className="border-t-2 border-win95-dark-gray my-1" />
            <button
              onClick={onClose}
              className="w-full text-left px-4 py-2 hover:bg-win95-title hover:text-white text-sm"
            >
              Close Menu
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
