import { SproutIcon, User2Icon } from 'lucide-react';
import { Button } from './ui/button';

interface NavBarProps {
  onReset: () => void;
}

export default function NavBar({ onReset }: NavBarProps) {
  return (
    <nav className='bg-white text-gray-900 border-b py-4 px-8 backdrop-blur supports-backdrop-filter:bg-white/50 sticky top-0 z-50'>
      <div className='container mx-auto flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <SproutIcon className='text-green-500' />
          <h1 className='text-2xl font-bold'>Habit Garden</h1>
        </div>

        <div className='flex items-center gap-2'>
          <User2Icon />
          <Button onClick={onReset}>Reset</Button>
        </div>
      </div>
    </nav>
  );
}
