import { useApp } from '../contexts/AppContext';

export function AlaiLogo() {
  const { theme } = useApp();
  
  return (
    <div className={`text-[18px] tracking-wide ${
      theme === 'dark' ? 'text-white' : 'text-[#111827]'
    }`} style={{ 
      fontFamily: "'Poppins', sans-serif",
      fontWeight: 600,
      letterSpacing: '-0.05em'
    }}>
      alai
    </div>
  );
}