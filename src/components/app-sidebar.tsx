'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bookmark, Heart, Home, Library, Upload, Tags } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Logo } from './logo';
import { categories } from '@/lib/data';
import { cn } from '@/lib/utils';

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };
  
  return (
    <Sidebar collapsible="icon" className="hidden md:flex">
      <SidebarHeader>
        <Link href="/" className="block group-data-[collapsible=icon]:hidden">
          <Logo />
        </Link>
         <Link href="/" className="hidden group-data-[collapsible=icon]:block">
           <Bookmark className="h-6 w-6 text-primary" />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/')}
              tooltip={{ children: 'Home' }}
            >
              <Link href="/">
                <Home />
                <span>Home</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/library')}
              tooltip={{ children: 'My Library' }}
            >
              <Link href="/library">
                <Library />
                <span>My Library</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/favorites')}
              tooltip={{ children: 'Favorites' }}
            >
              <Link href="/favorites">
                <Heart />
                <span>Favorites</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive('/upload')}
              tooltip={{ children: 'Upload' }}
            >
              <Link href="/upload">
                <Upload />
                <span>Upload</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="flex items-center gap-2">
            <Tags /> Categories
          </SidebarGroupLabel>
          <SidebarMenu>
            {categories.map((category) => (
              <SidebarMenuItem key={category.id}>
                <Link
                  href={`/category/${category.id}`}
                  className={cn(
                    'group flex w-full items-center gap-2 rounded-md p-2 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                    'group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center'
                  )}
                >
                  <span className="h-2 w-2 rounded-full bg-primary group-data-[collapsible=icon]:hidden" />
                  <span className="truncate">{category.name}</span>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
