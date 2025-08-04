'use client';

import React, { useState } from 'react';
import {
  Masthead,
  MastheadMain,
  MastheadBrand,
  MastheadContent,
  MastheadToggle,
  MastheadLogo,
  Avatar,
  Brand,
  Dropdown,
  DropdownItem,
  DropdownList,
  MenuToggle,
  MenuToggleElement,
  PageToggleButton,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
} from '@patternfly/react-core';
import { UserIcon, BarsIcon, ThIcon, ExternalLinkAltIcon } from '@patternfly/react-icons';
import { useAuth } from '../contexts/AuthContext';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  mounted: boolean;
  isSidebarOpen?: boolean;
  onSidebarToggle?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ mounted, onSidebarToggle }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAppLauncherOpen, setIsAppLauncherOpen] = useState(false);

  // Helper component for user avatar
  const UserAvatar = () => {
    // Only render avatar when mounted to prevent hydration mismatch
    if (!mounted) {
      return <UserIcon style={{ fontSize: '20px' }} />;
    }
    
    const pictureUrl = user?.profile?.picture;
    
    // Check if we have a valid picture URL
    const hasValidPicture = pictureUrl && 
                           typeof pictureUrl === 'string' && 
                           pictureUrl.trim().length > 0 &&
                           pictureUrl !== '';
    
    if (hasValidPicture) {
      return <Avatar src={pictureUrl} alt="User avatar" />;
    }
    
    // Return a simple UserIcon for fallback
    return <UserIcon style={{ fontSize: '20px' }} />;
  };

  const onDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const onDropdownSelect = () => {
    setIsDropdownOpen(false);
  };

  const onAppLauncherToggle = () => {
    setIsAppLauncherOpen(!isAppLauncherOpen);
  };

  const onAppLauncherSelect = () => {
    setIsAppLauncherOpen(false);
  };

  const handleProfileClick = () => {
    // Only access env vars on the client side after mounting
    if (typeof window !== 'undefined') {
      const authority = process.env.NEXT_PUBLIC_OIDC_AUTHORITY;
      if (authority) {
        window.open(`${authority}/account`, '_blank');
      }
    }
  };

  const headerToolbar = (
    <Toolbar id="toolbar" isStatic>
      <ToolbarContent>
        <ToolbarGroup
          variant="action-group-plain"
          align={{ default: 'alignEnd' }}
          gap={{ default: 'gapMd' }}
        >
          {mounted && (
            <ToolbarItem>
              <Dropdown
                isOpen={isAppLauncherOpen}
                onSelect={onAppLauncherSelect}
                onOpenChange={(isOpen: boolean) => setIsAppLauncherOpen(isOpen)}
                popperProps={{ position: 'right' }}
                toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                  <MenuToggle
                    ref={toggleRef}
                    onClick={onAppLauncherToggle}
                    isExpanded={isAppLauncherOpen}
                    variant="plain"
                    aria-label="Application launcher"
                  >
                    <ThIcon />
                  </MenuToggle>
                )}
              >
                <DropdownList>
                  <DropdownItem 
                    icon={<ExternalLinkAltIcon />} 
                    onClick={() => window.open('https://portal.hadeed.com', '_blank')}
                    ouiaId="portal-item"
                  >
                    Hadeed Portal
                  </DropdownItem>
                  <DropdownItem 
                    icon={<ExternalLinkAltIcon />} 
                    onClick={() => window.open('https://hr.hadeed.com', '_blank')}
                    ouiaId="hr-item"
                  >
                    HR System
                  </DropdownItem>
                  <DropdownItem 
                    icon={<ExternalLinkAltIcon />} 
                    onClick={() => window.open('https://finance.hadeed.com', '_blank')}
                    ouiaId="finance-item"
                  >
                    Finance System
                  </DropdownItem>
                  <DropdownItem 
                    icon={<ExternalLinkAltIcon />} 
                    onClick={() => window.open('https://projects.hadeed.com', '_blank')}
                    ouiaId="projects-item"
                  >
                    Project Management
                  </DropdownItem>
                </DropdownList>
              </Dropdown>
            </ToolbarItem>
          )}
          <ToolbarItem>
            <ThemeToggle />
          </ToolbarItem>
          {mounted && isAuthenticated && (
            <ToolbarItem>
              <Dropdown
                isOpen={isDropdownOpen}
                onSelect={onDropdownSelect}
                onOpenChange={(isOpen: boolean) => setIsDropdownOpen(isOpen)}
                popperProps={{ position: 'right' }}
                toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                  <MenuToggle
                    ref={toggleRef}
                    onClick={onDropdownToggle}
                    isExpanded={isDropdownOpen}
                    icon={<UserAvatar />}
                  >
                    {mounted ? (user?.profile.name || user?.profile.preferred_username || 'User') : 'User'}
                  </MenuToggle>
                )}
              >
                <DropdownList>
                  <DropdownItem icon={<UserIcon />} onClick={handleProfileClick} ouiaId="profile-item">My Profile</DropdownItem>
                  <DropdownItem onClick={logout} ouiaId="logout-item">Logout</DropdownItem>
                </DropdownList>
              </Dropdown>
            </ToolbarItem>
          )}
        </ToolbarGroup>
      </ToolbarContent>
    </Toolbar>
  );

  return (
    <Masthead>
      <MastheadMain>
        <MastheadToggle>
          {mounted && (
            <PageToggleButton 
              variant="plain" 
              aria-label="Toggle navigation"
              onClick={onSidebarToggle}
            >
              <BarsIcon />
            </PageToggleButton>
          )}
        </MastheadToggle>
        <MastheadBrand>
          <MastheadLogo>
            <Brand src="/hadeed.svg" alt="Hadeed Portal" />
          </MastheadLogo>
        </MastheadBrand>
      </MastheadMain>
      {mounted && <MastheadContent>{headerToolbar}</MastheadContent>}
    </Masthead>
  );
};
