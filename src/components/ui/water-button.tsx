import { Button } from '@/components/ui/button';
import { DropletIcon } from 'lucide-react';

interface WaterButtonProps {
  disabled?: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}

export function WaterButton({
  disabled,
  onClick,
  className,
  children,
}: WaterButtonProps) {
  return (
    <Button
      disabled={disabled}
      onClick={onClick}
      className={`bg-blue-600 cursor-pointer ${className || ''}`}
    >
      <DropletIcon />
      {children}
    </Button>
  );
}
