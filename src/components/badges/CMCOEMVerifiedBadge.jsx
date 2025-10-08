import React from 'react';
import { CheckCircle, Star, Diamond } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";


const CMCOEMVerifiedBadge = ({ isMember, verified, tier = 'regular', small = false }) => {
  if (!isMember || !verified) return null;
  
  const badgeStyles = {
    regular: {
      bg: 'bg-blue-100',
      text: 'text-blue-700',
      border: 'border-blue-200',
      icon: <CheckCircle className={cn("h-4 w-4", small ? "h-3 w-3" : "h-4 w-4")} />,
      label: 'Socio CMCOEM'
    },
    gold: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-700',
      border: 'border-yellow-200',
      icon: <Star className={cn("h-4 w-4", small ? "h-3 w-3" : "h-4 w-4")} />,
      label: 'Socio Gold'
    },
    platinum: {
      bg: 'bg-gray-800',
      text: 'text-white',
      border: 'border-gray-700',
      icon: <Diamond className={cn("h-4 w-4", small ? "h-3 w-3" : "h-4 w-4")} />,
      label: 'Socio Platinum'
    }
  };
  
  const style = badgeStyles[tier] || badgeStyles.regular;
  
  const badgeContent = (
    <div className={cn(
        "inline-flex items-center gap-2 rounded-full font-semibold border",
        style.bg,
        style.text,
        style.border,
        small ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      )}
    >
      {style.icon}
      <span>{style.label}</span>
    </div>
  );

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          {badgeContent}
        </TooltipTrigger>
        <TooltipContent>
          <p>Este profesional es un socio verificado del CMCOEM.</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default CMCOEMVerifiedBadge;