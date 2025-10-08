import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ProfessionalBadges = ({ badges }) => {
  if (!badges || badges.length === 0) return null;

  return (
    <div className="badges">
      <div className="flex flex-wrap gap-2">
        <TooltipProvider>
          {badges.map(badge => (
            <Tooltip key={badge.id}>
              <TooltipTrigger>
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border-2"
                  style={{
                    borderColor: badge.color,
                    backgroundColor: `${badge.color}20`, // e.g., #3b82f620 for 12.5% opacity
                    color: badge.color,
                  }}
                >
                  <span className="text-sm">{badge.icon}</span>
                  <span>{badge.name}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{badge.description || badge.name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </div>
    </div>
  );
};

export default ProfessionalBadges;