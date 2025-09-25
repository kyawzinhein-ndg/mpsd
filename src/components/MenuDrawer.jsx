import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { IoPersonCircleOutline, IoSettingsOutline, IoLogOutOutline } from 'react-icons/io5';

export default function MenuDrawer({ isOpen, onOpenChange }) {
  return (
    <Drawer direction="right" open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent className="h-full max-w-xs ml-auto">
        <DrawerHeader>
          <DrawerTitle>Menu</DrawerTitle>
        </DrawerHeader>
        <div className="flex flex-col gap-2 p-4">
          <Button variant="ghost" className="justify-start gap-3 p-6 text-base">
            <IoPersonCircleOutline className="h-6 w-6 text-muted-foreground" />
            Profile
          </Button>
          <Button variant="ghost" className="justify-start gap-3 p-6 text-base">
            <IoSettingsOutline className="h-6 w-6 text-muted-foreground" />
            Settings
          </Button>
          <Button variant="ghost" className="justify-start gap-3 p-6 text-base text-destructive">
            <IoLogOutOutline className="h-6 w-6" />
            Log Out
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}