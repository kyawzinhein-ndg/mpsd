// src/pages/ShopDetailsContent.jsx

import React from 'react';
import { Button } from '@/components/ui/button';
import { DrawerHeader, DrawerTitle, DrawerDescription } from '@/components/ui/drawer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { IoCall, IoLogoFacebook, IoChatbubbleEllipsesOutline, IoLogoTiktok, IoPaperPlane, IoLocationSharp } from 'react-icons/io5';

// Social Icon helper (no changes needed)
const SocialIcon = ({ platform, url }) => {
    const iconMap = {
        facebook: { icon: <IoLogoFacebook className="text-xl" />, className: 'bg-blue-600 hover:bg-blue-700' },
        viber:    { icon: <IoChatbubbleEllipsesOutline className="text-xl" />, className: 'bg-purple-600 hover:bg-purple-700' },
        tiktok:   { icon: <IoLogoTiktok className="text-xl" />, className: 'bg-black hover:bg-gray-700' },
        telegram: { icon: <IoPaperPlane className="text-xl" />, className: 'bg-sky-500 hover:bg-sky-600' },
        map:      { icon: <IoLocationSharp className="text-xl" />, className: 'bg-red-500 hover:bg-red-600' },
    };
    const platformInfo = iconMap[platform];
    if (!platformInfo) return null;
    return (
        <Button asChild size="icon" className={`h-11 w-11 rounded-xl ${platformInfo.className}`}>
            <a href={url} target="_blank" rel="noopener noreferrer">{platformInfo.icon}</a>
        </Button>
    );
};

export default function ShopDetailsContent({ shop }) {
  const placeholderUrl = `https://placehold.co/80x80/e2e8f0/64748b.png?text=${encodeURIComponent(shop.name.charAt(0))}`;
  const imageUrl = shop.logo.startsWith('/images/') 
    ? shop.logo 
    : placeholderUrl;

  return (
    <div className="mx-auto grid max-h-[85vh] w-full max-w-sm grid-rows-[auto_1fr]">
      {/* Top drag handle */}
      <div className="p-4 pb-0">
          <div className="mx-auto h-1.5 w-12 flex-shrink-0 rounded-full bg-muted" />
      </div>

      <DrawerHeader className="flex-shrink-0">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 border-2">
            <AvatarImage src={imageUrl} alt={shop.name} />
            <AvatarFallback>{shop.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-left">
            <h2 className="text-2xl font-bold text-foreground">{shop.name}</h2>
            <p className="text-sm text-muted-foreground">{shop.town}, {shop.city}</p>
          </div>
        </div>
      </DrawerHeader>

      <ScrollArea className="px-3">
        <div className="space-y-3 pb-8">
        
          {shop.address && (
            <Card>
              <CardHeader className="p-3 pb-2">
                <CardTitle className="text-sm font-semibold">Address</CardTitle>
              </CardHeader>
              <CardContent className="p-3 pt-0 text-sm">
                <p>{shop.address}</p>
              </CardContent>
            </Card>
          )}

          {Object.keys(shop.socials).length > 0 && (
            <Card>
              <CardHeader className="p-3 pb-2">
                <CardTitle className="text-sm font-semibold">Connect</CardTitle>
              </CardHeader>
              {/* --- THE FIX IS HERE: Removed justify-center and added flex-wrap --- */}
              <CardContent className="flex flex-wrap gap-2 p-3 pt-0">
                {Object.entries(shop.socials).map(([platform, url]) => (
                  <SocialIcon key={platform} platform={platform} url={url} />
                ))}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader className="p-3 pb-2">
                <CardTitle className="text-sm font-semibold">Phone</CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 space-y-2">
              {shop.phones.map((phone) => (
                <Button asChild key={phone.number} variant="outline" className="w-full justify-start gap-3 h-11">
                  <a href={`tel:${phone.number.replace(/\s/g, '')}`}>
                    <IoCall className="text-md text-primary" />
                    <span className="font-semibold text-sm">{phone.number}</span>
                  </a>
                </Button>
              ))}
            </CardContent>
          </Card>

        </div>
      </ScrollArea>
    </div>
  );
}