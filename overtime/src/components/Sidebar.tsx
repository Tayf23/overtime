'use client';

import React from 'react';
import {
  PageSidebar,
  PageSidebarBody,
  Nav,
  NavItem,
  NavList,
  NavExpandable,
} from '@patternfly/react-core';
import { usePathname, useRouter } from 'next/navigation';

interface SidebarProps {
  mounted: boolean;
  isAuthenticated: boolean;
  isSidebarOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  mounted, 
  isAuthenticated, 
  isSidebarOpen 
}) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleNavClick = (path: string) => {
    router.push(path);
  };

  if (!mounted || !isAuthenticated) {
    return undefined;
  }

  return (
    <PageSidebar isSidebarOpen={isSidebarOpen} className="main-sidebar">
      <PageSidebarBody>
        <Nav aria-label="Nav" ouiaId="main-nav">
          <NavList>
            <NavItem
              itemId="request-dashboard"
              isActive={pathname === '/request-dashboard'}
              onClick={() => handleNavClick('/request-dashboard')}
            >
              Employee OT Entry
              
            </NavItem>


            <NavItem
              itemId="approve-request-dashboard"
              isActive={pathname === '/approve-request-dashboard'}
              onClick={() => handleNavClick('/approve-request-dashboard')}
            >
              Approved OT Requests
              
            </NavItem>
          </NavList>
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  );
};
