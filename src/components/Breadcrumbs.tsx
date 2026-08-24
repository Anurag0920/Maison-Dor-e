import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  customItems?: BreadcrumbItem[];
  className?: string;
}

const ROUTE_LABELS: Record<string, string> = {
  menu: 'Menu Booklet',
  story: 'Heritage & Story',
  atmosphere: 'Atmosphere & Architecture',
  gallery: 'Visual Gallery',
  reviews: 'Reviews & Acclaim',
  visit: 'Visit & Hospitality',
};

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ customItems, className = '' }) => {
  const location = useLocation();

  const items: BreadcrumbItem[] = customItems || (() => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    
    const generated: BreadcrumbItem[] = [{ label: 'Home', path: '/' }];
    
    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments.length - 1;
      const label = ROUTE_LABELS[segment.toLowerCase()] || segment.charAt(0).toUpperCase() + segment.slice(1);
      
      generated.push({
        label,
        path: isLast ? undefined : currentPath,
      });
    });

    return generated;
  })();

  if (items.length <= 1) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center text-xs text-[#8C7A6B] font-light mb-8 ${className}`}
    >
      <ol className="flex items-center flex-wrap gap-1.5 sm:gap-2">
        {items.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-1.5 sm:gap-2">
              {index > 0 && (
                <ChevronRight className="w-3.5 h-3.5 text-[#C8B8A6] shrink-0" aria-hidden="true" />
              )}
              {isLast || !item.path ? (
                <span
                  className="font-medium text-[#241D17] truncate max-w-[200px] sm:max-w-none"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="flex items-center gap-1 text-[#8C7A6B] hover:text-[#966B43] transition-colors"
                >
                  {isFirst && <Home className="w-3.5 h-3.5 -mt-0.5 text-[#966B43]" />}
                  <span>{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
